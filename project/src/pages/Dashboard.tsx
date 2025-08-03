import React from 'react';
import { AlertCircle, Phone, MessageCircle, TrendingUp, Users, MapPin } from 'lucide-react';
import MetricCard from '../components/UI/MetricCard';
import Chart from '../components/UI/Chart';
import Badge from '../components/UI/Badge';
import { mockKPIs, mockAgents, zonePerformance, salesChartData } from '../data/mockData';

export default function Dashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="bg-gradient-to-r from-black to-gray-800 text-white rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-2">Welcome back, Rajesh!</h2>
          <p className="text-gray-300">Here's what's happening with your sales team today.</p>
        </div>
      </div>

      {/* KPI Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockKPIs.map((kpi, index) => (
          <MetricCard key={index} kpi={kpi} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Sales Timeline Chart */}
        <Chart title="Sales Timeline" className="lg:col-span-2">
          <div className="h-64 relative">
            <svg className="w-full h-full" viewBox="0 0 400 200">
              {/* Grid lines */}
              <defs>
                <pattern id="grid" width="40" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Sales line */}
              <polyline
                fill="none"
                stroke="#e5b611"
                strokeWidth="3"
                points="20,150 80,120 140,130 200,100 260,110 320,80 380,90"
              />
              
              {/* Target line */}
              <polyline
                fill="none"
                stroke="#c7c7c7"
                strokeWidth="2"
                strokeDasharray="5,5"
                points="20,160 80,140 140,135 200,120 260,115 320,105 380,100"
              />
              
              {/* Data points */}
              {[20, 80, 140, 200, 260, 320, 380].map((x, i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={[150, 120, 130, 100, 110, 80, 90][i]}
                  r="4"
                  fill="#e5b611"
                />
              ))}
            </svg>
            
            <div className="absolute bottom-2 left-4 flex space-x-4 text-xs">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-0.5 bg-yellow-500"></div>
                <span>Actual Sales</span>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-3 h-0.5 border-t-2 border-dashed border-gray-400"></div>
                <span>Target</span>
              </div>
            </div>
          </div>
        </Chart>

        {/* AI Insights */}
        <Chart title="AI Insights">
          <div className="space-y-4">
            <div className="p-4 bg-red-50 border-l-4 border-red-400 rounded">
              <div className="flex items-start space-x-2">
                <AlertCircle size={16} className="text-red-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-red-800">Zone B Alert</p>
                  <p className="text-xs text-red-600">Down 18% vs last week</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded">
              <div className="flex items-start space-x-2">
                <TrendingUp size={16} className="text-green-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-800">Corona Surge</p>
                  <p className="text-xs text-green-600">+22% growth this week</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
              <div className="flex items-start space-x-2">
                <Users size={16} className="text-yellow-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800">Agent Focus</p>
                  <p className="text-xs text-yellow-600">3 agents need attention</p>
                </div>
              </div>
            </div>
          </div>
        </Chart>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performers */}
        <Chart title="Top Performers">
          <div className="space-y-4">
            {mockAgents.slice(0, 3).map((agent, index) => (
              <div key={agent.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black rounded-full text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-black">{agent.name}</p>
                    <p className="text-xs text-gray-600">{agent.zone}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {agent.badge && (
                    <Badge variant="gold" size="sm">{agent.badge}</Badge>
                  )}
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-600">
                      ₹{(agent.totalSales / 1000).toFixed(0)}K
                    </p>
                    <p className="text-xs text-gray-500">
                      {((agent.totalSales / agent.target) * 100).toFixed(0)}% of target
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Chart>

        {/* Zone Performance */}
        <Chart title="Zone Performance">
          <div className="space-y-4">
            {zonePerformance.map((zone, index) => {
              const achievement = (zone.sales / zone.target) * 100;
              const isUnderperforming = achievement < 95;
              
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MapPin size={16} className="text-gray-500" />
                      <span className="font-medium text-black">{zone.zone}</span>
                      {isUnderperforming && (
                        <Badge variant="warning" size="sm">Needs Attention</Badge>
                      )}
                    </div>
                    <span className="text-sm font-medium">
                      {achievement.toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        achievement >= 100 ? 'bg-green-500' :
                        achievement >= 95 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(achievement, 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>₹{(zone.sales / 100000).toFixed(1)}L</span>
                    <span>Target: ₹{(zone.target / 100000).toFixed(1)}L</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Chart>
      </div>
    </div>
  );
}