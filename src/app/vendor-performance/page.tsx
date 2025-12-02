'use client';

import React, { useState, ChangeEvent } from 'react';
import { Maximize2, MoreHorizontal, Upload, TrendingUp, TrendingDown } from 'lucide-react';
import { MetricCard } from '@/components/MetricCard';
import { GaugeChart } from '@/components/GaugeChart';
import { CircularProgress } from '@/components/CircularProgress';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

type DailyMetric = {
  date: string;
  month: string;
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

export default function SingleVendorPage() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Analysis failed');
      }

      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!result) {
    return (
      <main className="flex-1 p-8 flex flex-col items-center justify-center min-h-[80vh]">
        <div className="max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Single Vendor Analytics</h1>
          <p className="text-gray-500 mb-8">Upload your production CSV to generate an instant ROI analysis for a specific vendor.</p>
          
          <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-gray-200 hover:border-indigo-500 transition-colors shadow-sm">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-indigo-600" />
              </div>
              <label
                htmlFor="file-upload"
                className="cursor-pointer bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm mb-2"
              >
                {loading ? 'Analyzing...' : 'Upload CSV Data'}
              </label>
              <input
                id="file-upload"
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFileChange}
                disabled={loading}
              />
              <p className="text-sm text-gray-400 mt-2">Supports .csv files with production columns</p>
              <div className="mt-4">
                 <a href="/sample.csv" download className="text-xs text-indigo-600 hover:underline">Download Sample CSV</a>
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-100">
              {error}
            </div>
          )}
        </div>
      </main>
    );
  }

  // Computed values for the dashboard
  const yieldVal = (result.yield_after * 100).toFixed(1) + '%';
  const throughputVal = result.throughput_after.toFixed(0);
  const scrapVal = (result.scrap_rate_after * 100).toFixed(1) + '%';
  const impactVal = '$' + (result.estimated_annual_impact_usd / 1000).toFixed(0) + 'K';
  const performanceScore = Math.min(100, result.yield_after * 100); // Simplified score
  
  const roiMultiple = (result.estimated_annual_impact_usd / result.vendor_cost_per_year).toFixed(1) + 'x';
  const roiPercent = Math.min(100, (result.estimated_annual_impact_usd / result.vendor_cost_per_year) * 20); // Scaled for visual

  return (
    <main className="flex-1 p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">{result.vendorName} Analytics</h1>
            <p className="text-sm text-gray-500">Based on uploaded production data</p>
          </div>
          <div className={`px-4 py-1.5 rounded-full text-sm font-medium uppercase ${
             result.recommendation === 'renew' ? 'bg-green-100 text-green-800' : 
             result.recommendation === 'cut' ? 'bg-red-100 text-red-800' : 
             'bg-yellow-100 text-yellow-800'
          }`}>
            {result.recommendation}
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          label="Yield (%)"
          value={yieldVal}
          trend={result.yield_delta_percent >= 0 ? 'up' : 'down'}
          sparklineData={result.sparklines.yield}
          color="#48bb78"
        />
        <MetricCard
          label="Throughput (units/hr)"
          value={throughputVal}
          trend={result.throughput_delta_percent >= 0 ? 'up' : 'down'}
          sparklineData={result.sparklines.throughput}
          color="#4fd1c5"
        />
        <MetricCard
          label="Scrap Rate (%)"
          value={scrapVal}
          trend={result.scrap_delta_percent <= 0 ? 'up' : 'down'} // lower scrap is good (up trend in goodness)
          sparklineData={result.sparklines.scrapRate}
          color="#9f7aea"
        />
        <MetricCard
          label="Annual Financial Impact"
          value={impactVal}
          trend="up"
          sparklineData={result.sparklines.financial}
          color="#fbd38d"
        />
      </div>

      {/* Large Area Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-semibold text-gray-900">VENDOR PERFORMANCE OVER TIME</h2>
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
              <Maximize2 className="w-4 h-4 text-gray-400" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
              <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={result.dailyMetrics} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#48bb78" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#48bb78" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorScrap" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9f7aea" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#9f7aea" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4fd1c5" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#4fd1c5" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0aec0', fontSize: 12 }}
              />
              <YAxis 
                yAxisId="left"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0aec0', fontSize: 12 }}
                domain={['auto', 'auto']}
                label={{ value: 'Yield / Scrap (%)', angle: -90, position: 'insideLeft', fill: '#a0aec0' }}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0aec0', fontSize: 12 }}
                domain={['auto', 'auto']}
                label={{ value: 'Throughput', angle: 90, position: 'insideRight', fill: '#a0aec0' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="yield" 
                stroke="#48bb78" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorYield)" 
                name="Yield (%)"
              />
              <Area 
                yAxisId="left"
                type="monotone" 
                dataKey="scrapRate" 
                stroke="#9f7aea" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorScrap)" 
                name="Scrap Rate (%)"
              />
              <Area 
                yAxisId="right"
                type="monotone" 
                dataKey="throughput" 
                stroke="#4fd1c5" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorThroughput)" 
                name="Throughput"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#48bb78] rounded-full"></div>
            <span className="text-sm text-gray-500">Yield (%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#9f7aea] rounded-full"></div>
            <span className="text-sm text-gray-500">Scrap Rate (%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#4fd1c5] rounded-full"></div>
            <span className="text-sm text-gray-500">Throughput</span>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scrap Rate Trend */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">SCRAP RATE TREND</h3>
          </div>
          <div className="text-4xl font-semibold text-indigo-600 mb-6">{scrapVal}</div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.dailyMetrics}>
                <defs>
                  <linearGradient id="scrapGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#68d391" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#68d391" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <Line 
                  type="monotone" 
                  dataKey="scrapRate" 
                  stroke="#68d391" 
                  strokeWidth={2}
                  dot={false}
                  fill="url(#scrapGradient)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gauge */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">OVERALL PERFORMANCE</h3>
          </div>
          <div className="text-sm text-gray-500 mb-2">Performance Score</div>
          <div className="text-3xl font-semibold text-gray-900 mb-6">{performanceScore.toFixed(1)}/100</div>
          <GaugeChart 
            value={performanceScore} 
            max={100}
            colors={['#4fd1c5', '#fbd38d', '#68d391']} // teal -> yellow -> green
          />
        </div>

        {/* ROI Summary */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">ROI SUMMARY</h3>
          </div>
          <div className="text-sm text-gray-500 mb-4">Return on Investment</div>
          <div className="flex items-center justify-center mb-4">
            <CircularProgress percentage={Math.floor(roiPercent / 10) * 10} color="#4fd1c5" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <span className="text-sm text-gray-500">Payback Multiple</span>
              <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center">
                <span className="text-xs text-green-700 font-semibold">{roiMultiple}</span>
              </div>
            </div>
            <div className="text-xs text-center text-gray-500 mt-2">
              <span className="font-semibold text-gray-900">{impactVal}</span> annual value created
            </div>
          </div>
        </div>
      </div>

      {/* Summary Text */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm mt-8">
        <h3 className="text-base font-semibold text-gray-900 mb-3">Interpretation</h3>
        <p className="text-sm text-gray-500 leading-relaxed">
          {result.summary}
        </p>
      </div>

      {/* Reset Button */}
      <div className="flex justify-center mt-8">
        <button 
          onClick={() => setResult(null)}
          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
        >
          Start New Analysis
        </button>
      </div>
    </main>
  );
}
