'use client';

import React from 'react';
import { Upload, FileText, Settings } from 'lucide-react';

export default function DataUploadPage() {
  return (
    <main className="flex-1 p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">Data Upload Management</h1>
        <p className="text-sm text-gray-500">Manage your connected datasets here.</p>
      </div>
      
      <div className="bg-white p-8 rounded-2xl border-2 border-dashed border-gray-200 hover:border-indigo-500 transition-colors shadow-sm flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
          <Upload className="w-8 h-8 text-indigo-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Upload New Dataset</h2>
        <p className="text-gray-500 mb-6 text-center max-w-md">
          Drag and drop your CSV files here, or click to browse. Supported formats: .csv, .xlsx
        </p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm">
          Select Files
        </button>
      </div>
    </main>
  );
}
