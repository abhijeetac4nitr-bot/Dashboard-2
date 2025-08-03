import React from 'react';
import { Target, Lightbulb, Share2, Mail, MessageSquare, Zap } from 'lucide-react';
import Chart from '../components/UI/Chart';
import Badge from '../components/UI/Badge';

export default function StrategicPlanning() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Insights to Share Panel */}
      <Chart title="AI-Curated Insights" className="mb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-black mb-4 flex items-center space-x-2">
              <Lightbulb size={20} className="text-yellow-500" />
              <span>Key Insights</span>
            </h4>
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Zap size={16} className="text-green-600 mt-1" />
                  <div>
                    <h5 className="font-medium text-green-800">Outstanding Performance</h5>
                    <p className="text-sm text-green-700">South Zone A exceeded target by 15% - Arjun Kumar's strategy working well</p>
                    <button className="mt-2 text-xs bg-green-600 text-white px-2 py-1 rounded">Add to Deck</button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-red-50 to-red-100 border border-red-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Target size={16} className="text-red-600 mt-1" />
                  <div>
                    <h5 className="font-medium text-red-800">Attention Required</h5>
                    <p className="text-sm text-red-700">Zone C performance down 18% - need intervention strategy</p>
                    <button className="mt-2 text-xs bg-red-600 text-white px-2 py-1 rounded">Add to Deck</button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <TrendingUp size={16} className="text-blue-600 mt-1" />
                  <div>
                    <h5 className="font-medium text-blue-800">Market Opportunity</h5>
                    <p className="text-sm text-blue-700">Corona showing 22% growth - consider increasing focus</p>
                    <button className="mt-2 text-xs bg-blue-600 text-white px-2 py-1 rounded">Add to Deck</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-black mb-4">Action Items</h4>
            <div className="space-y-3">
              {[
                { action: 'Schedule one-on-one with Vikram Reddy', priority: 'High', due: 'Today' },
                { action: 'Review Zone C strategy', priority: 'High', due: 'Tomorrow' },
                { action: 'Celebrate Arjun Kumar\'s success', priority: 'Medium', due: 'This Week' },
                { action: 'Analyze Corona growth drivers', priority: 'Medium', due: 'This Week' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-black">{item.action}</p>
                    <p className="text-xs text-gray-600">{item.due}</p>
                  </div>
                  <Badge
                    variant={item.priority === 'High' ? 'error' : 'warning'}
                    size="sm"
                  >
                    {item.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Chart>

      {/* Action Sharing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart title="Share Actions & Outcomes">
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h5 className="font-medium text-black mb-2">Meeting Outcomes</h5>
              <textarea
                className="w-full p-3 border border-gray-300 rounded-lg text-sm resize-none focus:outline-none focus:border-yellow-500"
                rows={4}
                placeholder="Add meeting notes and action items..."
              />
            </div>
            
            <div className="space-y-3">
              <h5 className="font-medium text-black">Share With:</h5>
              <div className="flex flex-wrap gap-2">
                {['Email', 'WhatsApp', 'Slack', 'Teams'].map((platform) => (
                  <button
                    key={platform}
                    className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black py-3 rounded-lg font-medium hover:shadow-lg transition-shadow">
              <Share2 size={16} className="inline mr-2" />
              Share Actions
            </button>
          </div>
        </Chart>

        <Chart title="Recent Shared Actions">
          <div className="space-y-4">
            {[
              { title: 'Weekly Team Review', date: '2025-01-14', platform: 'Email', status: 'Sent' },
              { title: 'Zone C Action Plan', date: '2025-01-13', platform: 'WhatsApp', status: 'Delivered' },
              { title: 'Corona Strategy Update', date: '2025-01-12', platform: 'Slack', status: 'Read' },
            ].map((action, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-black">{action.title}</p>
                  <p className="text-sm text-gray-600">{action.date} • {action.platform}</p>
                </div>
                <Badge
                  variant={action.status === 'Read' ? 'success' : 'info'}
                  size="sm"
                >
                  {action.status}
                </Badge>
              </div>
            ))}
          </div>
        </Chart>
      </div>
    </div>
  );
}