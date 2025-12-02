'use client';

import React from 'react';
import { FileText, Brain, Lightbulb, ArrowRight } from 'lucide-react';

export default function InterpretationPage() {
  return (
    <main className="flex-1 p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Interpretation & Insights</h1>
        <p className="text-sm text-gray-500">AI-generated insights based on your data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
              <Brain className="w-5 h-5 text-indigo-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Deep Analysis</h2>
          </div>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Based on the latest production data, Vendor A shows a strong correlation between increased throughput and consistent yield rates. This suggests their process control is highly stable even at higher speeds.
          </p>
          <div className="flex items-center text-indigo-600 font-medium text-sm cursor-pointer hover:text-indigo-700">
            View full report <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Recommendations</h2>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2"></div>
              <span className="text-gray-600">Consider negotiating a longer-term contract to lock in current rates given the high performance.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2"></div>
              <span className="text-gray-600">Investigate the dip in scrap rate during week 3 to replicate conditions.</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
