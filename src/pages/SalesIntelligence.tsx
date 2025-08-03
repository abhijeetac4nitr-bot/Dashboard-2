import React from 'react';
import { MapPin, TrendingUp, Target, Package } from 'lucide-react';
import Chart from '../components/UI/Chart';
import Badge from '../components/UI/Badge';
import { zonePerformance, productSales } from '../data/mockData';

export default function SalesIntelligence() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Zone Overview Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Chart title="Zone Performance Heatmap" className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-4">
            {zonePerformance.map((zone, index) => {
              const achievement = (zone.sales / zone.target) * 100;
              const getHeatColor = () => {
                if (achievement >= 100) return 'bg-green-500';
                if (achievement >= 95) return 'bg-yellow-500';
                if (achievement >= 80) return 'bg-orange-500';
                return 'bg-red-500';
              };

              return (
                <div
                  key={index}
                  className={`${getHeatColor()} text-white rounded-lg p-6 hover:scale-105 transition-transform cursor-pointer`}
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <MapPin size={20} />
                    <h4 className="font-semibold">{zone.zone}</h4>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold">₹{(zone.sales / 100000).toFixed(1)}L</p>
                    <p className="text-sm opacity-90">{achievement.toFixed(0)}% of target</p>
                    <p className="text-xs opacity-75">{zone.agents} agents</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Chart>

        {/* Conversion Funnel */}
        <Chart title="Conversion Funnel">
          <div className="space-y-4">
            {[
              { stage: 'Leads', value: 2450, percentage: 100 },
              { stage: 'Qualified', value: 1960, percentage: 80 },
              { stage: 'Proposals', value: 1470, percentage: 60 },
              { stage: 'Orders', value: 1225, percentage: 50 },
              { stage: 'Fulfilled', value: 1102, percentage: 45 },
            ].map((stage, index) => (
              <div key={index} className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                  <span className="text-sm text-gray-600">{stage.value}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${stage.percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">{stage.percentage}%</div>
              </div>
            ))}
          </div>
        </Chart>
      </div>

      {/* Product Sales & Agent Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Product-wise Sales */}
        <Chart title="Product Performance">
          <div className="space-y-4">
            {productSales.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <Package size={20} className="text-gray-600" />
                  <div>
                    <p className="font-medium text-black">{product.product}</p>
                    <p className="text-sm text-gray-600">₹{(product.sales / 1000).toFixed(0)}K</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge
                    variant={product.change > 0 ? 'success' : 'error'}
                    size="sm"
                  >
                    {product.change > 0 ? '+' : ''}{product.change}%
                  </Badge>
                  {product.change > 0 ? (
                    <TrendingUp size={16} className="text-green-500" />
                  ) : (
                    <TrendingUp size={16} className="text-red-500 rotate-180" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </Chart>

        {/* Target vs Achievement */}
        <Chart title="Target vs Achievement">
          <div className="space-y-6">
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#efefef"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#e5b611"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 56}`}
                    strokeDashoffset={`${2 * Math.PI * 56 * (1 - 0.77)}`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-black">77%</p>
                    <p className="text-xs text-gray-600">Overall</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600">Monthly Target Achievement</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700">Achieved</span>
                <span className="text-sm font-semibold text-green-600">₹45.2L</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700">Target</span>
                <span className="text-sm font-semibold text-gray-800">₹58.7L</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-700">Remaining</span>
                <span className="text-sm font-semibold text-red-600">₹13.5L</span>
              </div>
            </div>
          </div>
        </Chart>
      </div>
    </div>
  );
}