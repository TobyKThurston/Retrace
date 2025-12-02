'use client';

import { Maximize2, MoreHorizontal, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

// Vendor comparison data
const vendors = [
  { name: 'Vendor A', yield: 93.1, throughput: 135, scrapRate: 3.1, cost: 120000, value: 480000, roi: 4.0, status: 'Active', badge: 'RENEW' },
  { name: 'Vendor B', yield: 91.8, throughput: 128, scrapRate: 4.2, cost: 100000, value: 350000, roi: 3.5, status: 'Active', badge: null },
  { name: 'Vendor C', yield: 89.5, throughput: 118, scrapRate: 5.8, cost: 80000, value: 180000, roi: 2.25, status: 'Under Review', badge: null },
];

// Performance trend data for all vendors
const performanceTrendData = [
  { month: 'Jan', vendorA: 92.1, vendorB: 90.5, vendorC: 88.2 },
  { month: 'Feb', vendorA: 92.3, vendorB: 90.8, vendorC: 88.5 },
  { month: 'Mar', vendorA: 92.5, vendorB: 91.0, vendorC: 88.8 },
  { month: 'Apr', vendorA: 92.2, vendorB: 91.2, vendorC: 89.0 },
  { month: 'May', vendorA: 92.8, vendorB: 91.5, vendorC: 89.2 },
  { month: 'Jun', vendorA: 93.0, vendorB: 91.6, vendorC: 89.3 },
  { month: 'Jul', vendorA: 93.0, vendorB: 91.7, vendorC: 89.4 },
  { month: 'Aug', vendorA: 93.1, vendorB: 91.8, vendorC: 89.5 },
];

// ROI comparison data
const roiComparisonData = [
  { metric: 'Vendor A', value: 4.0 },
  { metric: 'Vendor B', value: 3.5 },
  { metric: 'Vendor C', value: 2.25 },
];

// Radar chart data for vendor comparison
const radarData = [
  { metric: 'Yield', vendorA: 93.1, vendorB: 91.8, vendorC: 89.5, max: 100 },
  { metric: 'Throughput', vendorA: 90, vendorB: 85, vendorC: 78, max: 100 },
  { metric: 'Quality', vendorA: 95, vendorB: 88, vendorC: 82, max: 100 },
  { metric: 'Cost Efficiency', vendorA: 85, vendorB: 90, vendorC: 92, max: 100 },
  { metric: 'Reliability', vendorA: 92, vendorB: 87, vendorC: 80, max: 100 },
];

export default function Dashboard() {
  return (
    <main className="flex-1 p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Vendor Performance</h1>
            <p className="text-sm text-gray-500">Comparative analysis across all active vendors</p>
          </div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm text-sm flex items-center gap-2">
            <ArrowUpRight className="w-4 h-4" />
            Add New Vendor
          </button>
        </div>
      </div>

      {/* Vendor Comparison Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-8 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">VENDOR COMPARISON</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Vendor</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Yield (%)</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Throughput</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Scrap Rate</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Annual Cost</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Value Created</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ROI</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {vendors.map((vendor, index) => (
                <tr key={index} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">{vendor.name}</span>
                      {vendor.badge && (
                        <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded-full text-xs font-medium">
                          {vendor.badge}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-900">{vendor.yield}%</span>
                      <TrendingUp className="w-3 h-3 text-green-600" />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-900">{vendor.throughput} units/hr</span>
                      <TrendingUp className="w-3 h-3 text-green-600" />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-900">{vendor.scrapRate}%</span>
                      <TrendingDown className="w-3 h-3 text-green-600" />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ${(vendor.cost / 1000).toFixed(0)}K
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                    ${(vendor.value / 1000).toFixed(0)}K
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold text-indigo-600">{vendor.roi.toFixed(1)}x</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                      vendor.status === 'Active' 
                        ? 'bg-green-50 text-green-700' 
                        : 'bg-yellow-50 text-yellow-700'
                    }`}>
                      {vendor.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Yield Performance Trend */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-semibold text-gray-900">YIELD PERFORMANCE TREND</h2>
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
              <AreaChart data={performanceTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="vendorAGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#48bb78" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#48bb78" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="vendorBGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4fd1c5" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4fd1c5" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="vendorCGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#9f7aea" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#9f7aea" stopOpacity={0.1}/>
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
                  domain={[85, 95]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#a0aec0', fontSize: 12 }}
                />
                <Tooltip 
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
                  dataKey="vendorA" 
                  stroke="#48bb78" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#vendorAGradient)" 
                  name="Vendor A"
                />
                <Area 
                  type="monotone" 
                  dataKey="vendorB" 
                  stroke="#4fd1c5" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#vendorBGradient)" 
                  name="Vendor B"
                />
                <Area 
                  type="monotone" 
                  dataKey="vendorC" 
                  stroke="#9f7aea" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#vendorCGradient)" 
                  name="Vendor C"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Vendor Comparison Radar */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-semibold text-gray-900">PERFORMANCE DIMENSIONS</h2>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                <Maximize2 className="w-4 h-4 text-gray-400" />
              </button>
              <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
                <MoreHorizontal className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis 
                  dataKey="metric" 
                  tick={{ fill: '#a0aec0', fontSize: 12 }}
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]}
                  tick={{ fill: '#a0aec0', fontSize: 10 }}
                />
                <Radar 
                  name="Vendor A" 
                  dataKey="vendorA" 
                  stroke="#48bb78" 
                  fill="#48bb78" 
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar 
                  name="Vendor B" 
                  dataKey="vendorB" 
                  stroke="#4fd1c5" 
                  fill="#4fd1c5" 
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar 
                  name="Vendor C" 
                  dataKey="vendorC" 
                  stroke="#9f7aea" 
                  fill="#9f7aea" 
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ROI Comparison Bar Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-base font-semibold text-gray-900">ROI COMPARISON</h2>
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
            <BarChart data={roiComparisonData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="metric" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0aec0', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#a0aec0', fontSize: 12 }}
                label={{ value: 'ROI Multiple', angle: -90, position: 'insideLeft', fill: '#a0aec0' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Bar dataKey="value" fill="#4fd1c5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Key Insights</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
            <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Top Performer: Vendor A</p>
              <p className="text-xs text-gray-500 mt-1">
                Leading in yield (93.1%) and ROI (4.0x). Consider renewing contract for maximum value.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
            <ArrowUpRight className="w-5 h-5 text-yellow-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Improvement Opportunity: Vendor C</p>
              <p className="text-xs text-gray-500 mt-1">
                Performance is 3.6% below Vendor A. Review contract terms or consider alternatives.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
            <MoreHorizontal className="w-5 h-5 text-indigo-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Portfolio Optimization</p>
              <p className="text-xs text-gray-500 mt-1">
                Combined value creation: $1.01M annually. Weighted average ROI: 3.25x across all vendors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
