import React from 'react';
import { Phone, MessageCircle, Star, Trophy, TrendingUp, MapPin } from 'lucide-react';
import Chart from '../components/UI/Chart';
import Badge from '../components/UI/Badge';
import { mockAgents } from '../data/mockData';

export default function AgentPerformance() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Leaderboard */}
      <Chart title="Agent Leaderboard" className="mb-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Rank</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Agent</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Zone</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Sales</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Target</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Achievement</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Badge</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockAgents
                .sort((a, b) => (b.totalSales / b.target) - (a.totalSales / a.target))
                .map((agent, index) => {
                  const achievement = (agent.totalSales / agent.target) * 100;
                  return (
                    <tr key={agent.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          {index === 0 && <Trophy size={16} className="text-yellow-500" />}
                          <span className="font-medium">{index + 1}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium">
                              {agent.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-black">{agent.name}</p>
                            <p className="text-xs text-gray-600">{agent.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-700">{agent.zone}</td>
                      <td className="py-4 px-4">
                        <span className="font-semibold text-green-600">
                          ₹{(agent.totalSales / 1000).toFixed(0)}K
                        </span>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-700">
                        ₹{(agent.target / 1000).toFixed(0)}K
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all duration-300 ${
                                achievement >= 100 ? 'bg-green-500' :
                                achievement >= 95 ? 'bg-yellow-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${Math.min(achievement, 100)}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{achievement.toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        {agent.badge && (
                          <Badge variant="gold" size="sm">{agent.badge}</Badge>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <button className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors">
                            <Phone size={16} />
                          </button>
                          <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                            <MessageCircle size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </Chart>

      {/* Agent Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockAgents.map((agent) => (
          <div key={agent.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                <span className="text-black font-bold">
                  {agent.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h3 className="font-semibold text-black">{agent.name}</h3>
                <p className="text-sm text-gray-600">{agent.zone}</p>
              </div>
            </div>

            {agent.badge && (
              <div className="mb-4">
                <Badge variant="gold" size="md">
                  <Star size={14} className="mr-1" />
                  {agent.badge}
                </Badge>
              </div>
            )}

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Sales</span>
                <span className="font-semibold text-green-600">₹{(agent.totalSales / 1000).toFixed(0)}K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Target</span>
                <span className="font-semibold text-gray-800">₹{(agent.target / 1000).toFixed(0)}K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Achievement</span>
                <span className={`font-semibold ${
                  (agent.totalSales / agent.target) >= 1 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {((agent.totalSales / agent.target) * 100).toFixed(0)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Outlet Visits</span>
                <span className="font-semibold text-blue-600">{agent.outletVisits}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-1">
                <Phone size={16} />
                <span className="text-sm">Call</span>
              </button>
              <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-1">
                <MessageCircle size={16} />
                <span className="text-sm">Message</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}