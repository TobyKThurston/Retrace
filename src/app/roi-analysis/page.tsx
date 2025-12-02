'use client';

import { DollarSign, TrendingUp, TrendingDown, Calculator, PieChart as PieChartIcon, Maximize2, MoreHorizontal } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend, Area, AreaChart } from 'recharts';

// ROI breakdown data
const roiBreakdownData = [
  { category: 'Yield Improvement', value: 180000, percentage: 37.5 },
  { category: 'Throughput Gain', value: 200000, percentage: 41.7 },
  { category: 'Scrap Reduction', value: 100000, percentage: 20.8 },
];

const COLORS = ['#48bb78', '#4fd1c5', '#9f7aea'];

// Monthly ROI accumulation
const monthlyROIData = [
  { month: 'Jan', cumulative: 40000, monthly: 40000, cost: 10000 },
  { month: 'Feb', cumulative: 100000, monthly: 60000, cost: 10000 },
  { month: 'Mar', cumulative: 160000, monthly: 60000, cost: 10000 },
  { month: 'Apr', cumulative: 220000, monthly: 60000, cost: 10000 },
  { month: 'May', cumulative: 280000, monthly: 60000, cost: 10000 },
  { month: 'Jun', cumulative: 340000, monthly: 60000, cost: 10000 },
  { month: 'Jul', cumulative: 400000, monthly: 60000, cost: 10000 },
  { month: 'Aug', cumulative: 480000, monthly: 80000, cost: 10000 },
];

// Payback period data
const paybackData = [
  { month: 'M1', invested: 10000, returned: 40000 },
  { month: 'M2', invested: 20000, returned: 100000 },
  { month: 'M3', invested: 30000, returned: 160000 },
  { month: 'M4', invested: 40000, returned: 220000 },
  { month: 'M5', invested: 50000, returned: 280000 },
  { month: 'M6', invested: 60000, returned: 340000 },
  { month: 'M7', invested: 70000, returned: 400000 },
  { month: 'M8', invested: 80000, returned: 480000 },
];

// Cost comparison data
const costComparisonData = [
  { category: 'Contract Cost', before: 0, after: 120000 },
  { category: 'Operational Savings', before: 0, after: 480000 },
  { category: 'Net Impact', before: 0, after: 360000 },
];

export default function ROIAnalysis() {
  return (
    <main className="flex-1 p-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">ROI Analysis - Vendor A</h1>
        <p className="text-sm text-gray-500">Comprehensive financial impact assessment</p>
      </div>

      {/* Key ROI Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total ROI */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-sm text-gray-500">Total ROI</div>
          </div>
          <div className="text-3xl font-semibold text-green-600 mb-1">+300%</div>
          <div className="text-xs text-gray-500">4x return on investment</div>
        </div>

        {/* Net Annual Value */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="text-sm text-gray-500">Net Annual Value</div>
          </div>
          <div className="text-3xl font-semibold text-gray-900 mb-1">$480,000</div>
          <div className="text-xs text-gray-500">After contract costs</div>
        </div>

        {/* Payback Period */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
              <Calculator className="w-5 h-5 text-teal-500" />
            </div>
            <div className="text-sm text-gray-500">Payback Period</div>
          </div>
          <div className="text-3xl font-semibold text-gray-900 mb-1">2.5 mo</div>
          <div className="text-xs text-gray-500">Break-even achieved</div>
        </div>

        {/* Annual Contract Cost */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-gray-500" />
            </div>
            <div className="text-sm text-gray-500">Contract Cost</div>
          </div>
          <div className="text-3xl font-semibold text-gray-900 mb-1">$120,000</div>
          <div className="text-xs text-gray-500">Annual investment</div>
        </div>
      </div>

      {/* ROI Breakdown and Payback Period */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* ROI Breakdown Pie Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-semibold text-gray-900">VALUE CREATION BREAKDOWN</h2>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                <Maximize2 className="w-4 h-4 text-gray-400" />
              </button>
              <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                <MoreHorizontal className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={roiBreakdownData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ percent }: { percent?: number }) => `${((percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {roiBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {roiBreakdownData.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  <span className="text-sm text-gray-900">{item.category}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">${item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payback Period Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-semibold text-gray-900">PAYBACK PERIOD ANALYSIS</h2>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                <Maximize2 className="w-4 h-4 text-gray-400" />
              </button>
              <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                <MoreHorizontal className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={paybackData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fc8181" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#fc8181" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorReturned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#48bb78" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#48bb78" stopOpacity={0.1}/>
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
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#a0aec0', fontSize: 12 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip 
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="invested" 
                  stroke="#fc8181" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorInvested)" 
                  name="Total Invested"
                />
                <Area 
                  type="monotone" 
                  dataKey="returned" 
                  stroke="#48bb78" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorReturned)" 
                  name="Value Returned"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-green-700 font-medium">Break-even achieved at month 2.5</p>
          </div>
        </div>
      </div>

      {/* Monthly ROI Accumulation */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-semibold text-gray-900">CUMULATIVE VALUE CREATION</h2>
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
            <AreaChart data={monthlyROIData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4fd1c5" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#4fd1c5" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorMonthly" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fbd38d" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#fbd38d" stopOpacity={0.1}/>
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
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0aec0', fontSize: 12 }}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip 
                formatter={(value: number) => `$${value.toLocaleString()}`}
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="cumulative" 
                stroke="#4fd1c5" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorCumulative)" 
                name="Cumulative Value"
              />
              <Area 
                type="monotone" 
                dataKey="monthly" 
                stroke="#fbd38d" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorMonthly)" 
                name="Monthly Value"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cost-Benefit Comparison */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-semibold text-gray-900">COST-BENEFIT COMPARISON</h2>
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
              <Maximize2 className="w-4 h-4 text-gray-400" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
              <MoreHorizontal className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={costComparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="category" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0aec0', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0aec0', fontSize: 12 }}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip 
                formatter={(value: number) => `$${value.toLocaleString()}`}
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Legend />
              <Bar dataKey="before" fill="#94a3b8" name="Before Vendor A" radius={[4, 4, 0, 0]} />
              <Bar dataKey="after" fill="#48bb78" name="With Vendor A" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm mb-8">
        <h2 className="text-base font-semibold text-gray-900 mb-4">FINANCIAL SUMMARY</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Annual Contract Cost</span>
              <span className="text-sm font-semibold text-gray-900">$120,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Yield Improvement Value</span>
              <span className="text-sm font-semibold text-green-600">+$180,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Throughput Gain Value</span>
              <span className="text-sm font-semibold text-green-600">+$200,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Scrap Reduction Value</span>
              <span className="text-sm font-semibold text-green-600">+$100,000</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Total Value Created</span>
              <span className="text-sm font-semibold text-green-600">$480,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Net Annual Benefit</span>
              <span className="text-sm font-semibold text-green-600">$360,000</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">ROI Percentage</span>
              <span className="text-sm font-semibold text-green-600">+300%</span>
            </div>
            <div className="flex justify-between items-center pb-3">
              <span className="text-sm text-gray-500">Payback Multiple</span>
              <span className="text-lg font-semibold text-green-600">4.0x</span>
            </div>
          </div>
        </div>
      </div>

      {/* ROI Interpretation */}
      <div className="bg-gradient-to-r from-green-50 to-indigo-50 rounded-lg border border-gray-200 p-6 shadow-sm">
        <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <PieChartIcon className="w-5 h-5 text-green-600" />
          ROI Analysis Summary
        </h3>
        <p className="text-sm text-gray-900 leading-relaxed mb-4">
          Vendor A demonstrates exceptional financial performance with a <span className="font-semibold text-green-600">4x return on investment</span>. 
          For every dollar invested in the annual contract ($120,000), the vendor generates $4 in value creation through improved yield (37.5% of value), 
          increased throughput (41.7% of value), and reduced scrap rates (20.8% of value).
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="text-xs text-gray-500 mb-1">Break-even</div>
            <div className="text-lg font-semibold text-indigo-600">2.5 months</div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="text-xs text-gray-500 mb-1">Monthly Value</div>
            <div className="text-lg font-semibold text-green-600">$60,000 avg</div>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="text-xs text-gray-500 mb-1">Annual Net Benefit</div>
            <div className="text-lg font-semibold text-green-600">$360,000</div>
          </div>
        </div>
      </div>
    </main>
  );
}
