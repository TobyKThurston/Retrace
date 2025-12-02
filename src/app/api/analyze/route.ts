import { NextRequest, NextResponse } from 'next/server';
import Papa from 'papaparse';

// --- Defaults ---
const DEFAULT_VENDOR_NAME = 'Vendor A';
const DEFAULT_VENDOR_COST = 120000;
const DEFAULT_REVENUE = 50;
const DEFAULT_SCRAP_COST = 20;

// --- Types ---

type CsvRow = {
  date: string;
  ai_enabled: string | number;
  units_processed: string | number;
  good_units: string | number;
  scrap_units: string | number;
  runtime_hours: string | number;
  [key: string]: any; 
};

type DailyMetric = {
  date: string;
  month: string; // Formatted for chart
  yield: number;
  throughput: number;
  scrapRate: number;
};

type AnalysisResult = {
  vendorName: string;
  yield_before: number;
  yield_after: number;
  yield_delta_percent: number;
  throughput_before: number;
  throughput_after: number;
  throughput_delta_percent: number;
  scrap_rate_before: number;
  scrap_rate_after: number;
  scrap_delta_percent: number;
  estimated_annual_impact_usd: number;
  vendor_cost_per_year: number;
  recommendation: "renew" | "renegotiate" | "cut";
  summary: string;
  dailyMetrics: DailyMetric[];
  sparklines: {
    yield: number[];
    throughput: number[];
    scrapRate: number[];
    financial: number[];
  };
};

// --- Helper Functions ---

const REQUIRED_HEADERS = [
  'date',
  'ai_enabled',
  'units_processed',
  'good_units',
  'scrap_units',
  'runtime_hours'
];

function parseCsvToRows(csvString: string): CsvRow[] {
  const result = Papa.parse<CsvRow>(csvString, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: true,
  });

  if (result.meta.fields) {
    const missingHeaders = REQUIRED_HEADERS.filter(h => !result.meta.fields!.includes(h));
    if (missingHeaders.length > 0) {
      throw new Error(`CSV is missing required columns: ${missingHeaders.join(', ')}`);
    }
  } else {
    throw new Error('Could not parse CSV headers.');
  }

  return result.data;
}

function computeMetrics(rows: CsvRow[]) {
  // 1. Validate and Clean Data
  const validRows = rows.filter(r => 
    r.ai_enabled !== undefined &&
    r.units_processed !== undefined &&
    r.good_units !== undefined &&
    r.scrap_units !== undefined &&
    r.runtime_hours !== undefined &&
    r.date
  ).map(r => ({
    ...r,
    ai_enabled: Number(r.ai_enabled),
    units_processed: Number(r.units_processed),
    good_units: Number(r.good_units),
    scrap_units: Number(r.scrap_units),
    runtime_hours: Number(r.runtime_hours)
  }));

  // 2. Split Data
  const beforeRows = validRows.filter(r => r.ai_enabled === 0);
  const afterRows = validRows.filter(r => r.ai_enabled === 1);

  if (beforeRows.length === 0 || afterRows.length === 0) {
    throw new Error("CSV must contain both 'before' (ai_enabled=0) and 'after' (ai_enabled=1) data rows.");
  }

  // 3. Compute per-row metrics and then average them
  const getAvg = (data: typeof validRows, metricFn: (r: typeof validRows[0]) => number) => {
    if (data.length === 0) return 0;
    const sum = data.reduce((acc, r) => acc + metricFn(r), 0);
    return sum / data.length;
  };

  // Safe division helper
  const safeDiv = (n: number, d: number) => d === 0 ? 0 : n / d;

  const yieldFn = (r: typeof validRows[0]) => safeDiv(r.good_units, r.units_processed);
  const throughputFn = (r: typeof validRows[0]) => safeDiv(r.units_processed, r.runtime_hours);
  const scrapFn = (r: typeof validRows[0]) => safeDiv(r.scrap_units, r.units_processed);

  const yield_before = getAvg(beforeRows, yieldFn);
  const yield_after = getAvg(afterRows, yieldFn);

  const throughput_before = getAvg(beforeRows, throughputFn);
  const throughput_after = getAvg(afterRows, throughputFn);

  const scrap_rate_before = getAvg(beforeRows, scrapFn);
  const scrap_rate_after = getAvg(afterRows, scrapFn);

  // 4. Compute Deltas
  const getDelta = (after: number, before: number) => before === 0 ? 0 : (after - before) / before;
  
  const yield_delta_percent = getDelta(yield_after, yield_before);
  const throughput_delta_percent = getDelta(throughput_after, throughput_before);
  const scrap_delta_percent = getDelta(scrap_rate_after, scrap_rate_before);

  // Avg units processed before (for financial calc)
  const avg_units_processed_before = getAvg(beforeRows, r => r.units_processed);

  // 5. Daily Metrics for Charts
  const dailyMetrics = validRows.map(r => {
     const yieldVal = safeDiv(r.good_units, r.units_processed) * 100;
     const throughputVal = safeDiv(r.units_processed, r.runtime_hours);
     const scrapVal = safeDiv(r.scrap_units, r.units_processed) * 100;
     
     // Simple date formatting
     const d = new Date(r.date);
     const month = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

     return {
       date: r.date,
       month,
       yield: parseFloat(yieldVal.toFixed(2)),
       throughput: parseFloat(throughputVal.toFixed(1)),
       scrapRate: parseFloat(scrapVal.toFixed(2))
     };
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // 6. Sparklines (take all points)
  const sparklines = {
      yield: dailyMetrics.map(d => d.yield),
      throughput: dailyMetrics.map(d => d.throughput),
      scrapRate: dailyMetrics.map(d => d.scrapRate),
      // Fake financial sparkline scaling with yield for demo
      financial: dailyMetrics.map(d => d.yield * 5000) 
  };

  return {
    yield_before,
    yield_after,
    yield_delta_percent,
    throughput_before,
    throughput_after,
    throughput_delta_percent,
    scrap_rate_before,
    scrap_rate_after,
    scrap_delta_percent,
    avg_units_processed_before,
    dailyMetrics,
    sparklines
  };
}

function computeFinancialImpact(
  metrics: ReturnType<typeof computeMetrics>,
  revenuePerGoodUnit: number,
  costPerScrapUnit: number,
) {
  const {
    yield_before,
    yield_after,
    scrap_rate_before,
    scrap_rate_after,
    avg_units_processed_before
  } = metrics;

  // For sample CSV: 
  // yield_before = ~92.3%, yield_after = ~93.6% (delta ~1.3%)
  // scrap_before = ~7.9%, scrap_after = ~6.2% (delta ~1.7%)
  // avg_units_before = 1050
  
  const yield_improvement = Math.max(0, yield_after - yield_before);
  const extra_good_units_per_period = yield_improvement * avg_units_processed_before;
  
  const scrap_reduction = Math.max(0, scrap_rate_before - scrap_rate_after);
  const reduced_scrap_units_per_period = scrap_reduction * avg_units_processed_before;

  const revenue_gain_per_period = extra_good_units_per_period * revenuePerGoodUnit;
  const scrap_savings_per_period = reduced_scrap_units_per_period * costPerScrapUnit;
  
  // Correct logic: Gain is per DAY in the sample (since rows are daily), but math assumed "period"
  // In the prompt, "Assume 'period' is roughly a week worth of data".
  // But the sample CSV has daily rows. 
  // computeMetrics averages over rows. So "per_period" here really means "per row average" (per day).
  // To get annual: per_day * 365 (or business days, say 260).
  // The previous logic was: total_gain_per_period * 52.
  // If "period" was a week, that works.
  // Here "avg_units_processed_before" is average PER ROW (per day).
  // So extra_good_units is PER DAY.
  // We should multiply by operational days per year. Let's assume 365 for continuous or 260 for business.
  // Let's use 300 as a reasonable manufacturing estimate, or simply 52 weeks * 5 days = 260.
  
  const total_gain_per_day = revenue_gain_per_period + scrap_savings_per_period;
  const estimated_annual_impact_usd = total_gain_per_day * 300; // Adjusted from 52 to represent daily -> annual

  return estimated_annual_impact_usd;
}

function getRecommendationAndSummary(
  estimated_annual_impact_usd: number,
  vendor_cost_per_year: number,
  vendorName: string,
  metrics: ReturnType<typeof computeMetrics>
): { recommendation: AnalysisResult['recommendation']; summary: string } {
  let recommendation: AnalysisResult['recommendation'] = "renegotiate";

  if (estimated_annual_impact_usd > 5 * vendor_cost_per_year) {
    recommendation = "renew";
  } else if (estimated_annual_impact_usd < vendor_cost_per_year) {
    recommendation = "cut";
  } else {
    recommendation = "renegotiate";
  }

  const yieldBeforePct = (metrics.yield_before * 100).toFixed(1);
  const yieldAfterPct = (metrics.yield_after * 100).toFixed(1);
  const scrapDeltaAbs = Math.abs(metrics.scrap_delta_percent * 100).toFixed(1);
  const impactStr = estimated_annual_impact_usd.toLocaleString(undefined, { maximumFractionDigits: 0 });
  const costStr = vendor_cost_per_year.toLocaleString(undefined, { maximumFractionDigits: 0 });

  const summary = `After enabling ${vendorName}, average yield improved from ${yieldBeforePct}% to ${yieldAfterPct}%, and scrap rate decreased by ${scrapDeltaAbs}%. Based on your economics, we estimate about $${impactStr} per year in value. At a contract cost of $${costStr} per year, the recommendation is to ${recommendation}.`;

  return { recommendation, summary };
}

// --- Main Route Handler ---

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Extract fields with defaults
    const vendorName = formData.get('vendorName') as string || DEFAULT_VENDOR_NAME;
    
    const vendorCostPerYearStr = formData.get('vendorCostPerYear') as string;
    const vendorCostPerYear = vendorCostPerYearStr ? parseFloat(vendorCostPerYearStr) : DEFAULT_VENDOR_COST;

    const revenuePerGoodUnitStr = formData.get('revenuePerGoodUnit') as string;
    const revenuePerGoodUnit = revenuePerGoodUnitStr ? parseFloat(revenuePerGoodUnitStr) : DEFAULT_REVENUE;

    const costPerScrapUnitStr = formData.get('costPerScrapUnit') as string;
    const costPerScrapUnit = costPerScrapUnitStr ? parseFloat(costPerScrapUnitStr) : DEFAULT_SCRAP_COST;

    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const fileText = await file.text();
    const rows = parseCsvToRows(fileText);
    const metrics = computeMetrics(rows);
    const estimated_annual_impact_usd = computeFinancialImpact(metrics, revenuePerGoodUnit, costPerScrapUnit);
    const { recommendation, summary } = getRecommendationAndSummary(
      estimated_annual_impact_usd,
      vendorCostPerYear,
      vendorName,
      metrics
    );

    const response: AnalysisResult = {
      vendorName,
      yield_before: metrics.yield_before,
      yield_after: metrics.yield_after,
      yield_delta_percent: metrics.yield_delta_percent,
      throughput_before: metrics.throughput_before,
      throughput_after: metrics.throughput_after,
      throughput_delta_percent: metrics.throughput_delta_percent,
      scrap_rate_before: metrics.scrap_rate_before,
      scrap_rate_after: metrics.scrap_rate_after,
      scrap_delta_percent: metrics.scrap_delta_percent,
      estimated_annual_impact_usd,
      vendor_cost_per_year: vendorCostPerYear,
      recommendation,
      summary,
      dailyMetrics: metrics.dailyMetrics,
      sparklines: metrics.sparklines
    };

    return NextResponse.json(response);

  } catch (error: any) {
    console.error("Error in analyze route:", error);
    const status = error.message.includes('CSV') ? 400 : 500;
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status });
  }
}
