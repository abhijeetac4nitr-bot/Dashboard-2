import React from 'react';
import { Download, FileText, Presentation, Table, Calendar, Mail } from 'lucide-react';
import Chart from '../components/UI/Chart';

export default function Reports() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Quick Export Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer group">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-red-100 rounded-lg group-hover:bg-red-200 transition-colors">
              <FileText size={24} className="text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-black">PDF Report</h3>
              <p className="text-sm text-gray-600">Comprehensive sales report</p>
            </div>
          </div>
          <button className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2">
            <Download size={16} />
            <span>Export PDF</span>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer group">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-orange-100 rounded-lg group-hover:bg-orange-200 transition-colors">
              <Presentation size={24} className="text-orange-600" />
            </div>
            <div>
              <h3 className="font-semibold text-black">Meeting Deck</h3>
              <p className="text-sm text-gray-600">Auto-generated presentation</p>
            </div>
          </div>
          <button className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center space-x-2">
            <Download size={16} />
            <span>Export PPT</span>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer group">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
              <Table size={24} className="text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-black">Excel Export</h3>
              <p className="text-sm text-gray-600">Raw data for analysis</p>
            </div>
          </div>
          <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
            <Download size={16} />
            <span>Export Excel</span>
          </button>
        </div>
      </div>

      {/* Meeting Deck Builder */}
      <Chart title="Meeting Deck Builder" className="mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-black mb-4">Available Charts & Insights</h4>
            <div className="space-y-3">
              {[
                'Sales Performance Timeline',
                'Zone Comparison Chart',
                'Top Performers Leaderboard',
                'Product Sales Breakdown',
                'Exception Summary',
                'Target vs Achievement',
              ].map((chart, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <span className="text-sm text-gray-700">{chart}</span>
                  <button className="text-xs bg-black text-white px-2 py-1 rounded">
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-black mb-4">Meeting Deck Preview</h4>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center text-gray-500">
              <Presentation size={48} className="mx-auto mb-4 text-gray-400" />
              <p>Drag charts here to build your meeting deck</p>
              <p className="text-sm">Or use our AI-powered auto-generation</p>
              <button className="mt-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-shadow">
                Auto-Generate Deck
              </button>
            </div>
          </div>
        </div>
      </Chart>

      {/* Scheduled Reports */}
      <Chart title="Scheduled Reports">
        <div className="space-y-4">
          {[
            { name: 'Weekly Performance Summary', frequency: 'Every Monday', recipients: 'leadership@abinbev.com', nextRun: '2025-01-20' },
            { name: 'Monthly Zone Report', frequency: 'First of every month', recipients: 'rajesh.nair@abinbev.com', nextRun: '2025-02-01' },
            { name: 'Agent Performance Review', frequency: 'Bi-weekly', recipients: 'hr@abinbev.com', nextRun: '2025-01-27' },
          ].map((report, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-gray-600" />
                <div>
                  <p className="font-medium text-black">{report.name}</p>
                  <p className="text-sm text-gray-600">{report.frequency} • {report.recipients}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-black">Next Run</p>
                  <p className="text-xs text-gray-600">{report.nextRun}</p>
                </div>
                <button className="px-3 py-1.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </Chart>
    </div>
  );
}