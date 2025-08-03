import React from 'react';
import { MapPin, Calendar, AlertCircle, Star, Phone } from 'lucide-react';
import Chart from '../components/UI/Chart';
import Badge from '../components/UI/Badge';
import { mockOutlets } from '../data/mockData';

export default function OutletPerformance() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Outlet Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <MapPin size={24} className="text-blue-600" />
            <div>
              <p className="text-2xl font-bold text-black">1,247</p>
              <p className="text-sm text-gray-600">Total Outlets</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <Star size={24} className="text-yellow-500" />
            <div>
              <p className="text-2xl font-bold text-black">186</p>
              <p className="text-sm text-gray-600">VIP Outlets</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <AlertCircle size={24} className="text-red-500" />
            <div>
              <p className="text-2xl font-bold text-black">23</p>
              <p className="text-sm text-gray-600">Problematic</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <Calendar size={24} className="text-green-600" />
            <div>
              <p className="text-2xl font-bold text-black">892</p>
              <p className="text-sm text-gray-600">Visited This Week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Outlet List */}
      <Chart title="Outlet Performance Details">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Outlet</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Agent</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Sales Volume</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Last Visit</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Exceptions</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockOutlets.map((outlet) => {
                const getStatusVariant = () => {
                  switch (outlet.status) {
                    case 'VIP': return 'gold';
                    case 'Problematic': return 'error';
                    case 'New': return 'info';
                    default: return 'success';
                  }
                };

                const daysSinceVisit = Math.floor(
                  (new Date().getTime() - new Date(outlet.lastVisit).getTime()) / (1000 * 60 * 60 * 24)
                );

                return (
                  <tr key={outlet.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div>
                        <p className="font-medium text-black">{outlet.name}</p>
                        <p className="text-sm text-gray-600 flex items-center">
                          <MapPin size={12} className="mr-1" />
                          {outlet.location}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">{outlet.agent}</td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-green-600">
                        ₹{(outlet.salesVolume / 1000).toFixed(0)}K
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm text-gray-700">{outlet.lastVisit}</p>
                        <p className={`text-xs ${daysSinceVisit > 7 ? 'text-red-600' : 'text-gray-500'}`}>
                          {daysSinceVisit} days ago
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={getStatusVariant()} size="sm">
                        {outlet.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-1">
                        <span className={`text-sm font-medium ${
                          outlet.exceptionCount > 5 ? 'text-red-600' :
                          outlet.exceptionCount > 0 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {outlet.exceptionCount}
                        </span>
                        {outlet.exceptionCount > 5 && (
                          <AlertCircle size={14} className="text-red-500" />
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                        <Phone size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Chart>

      {/* Outlet Performance Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {mockOutlets.map((outlet) => (
          <div key={outlet.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-black">{outlet.name}</h3>
                <p className="text-sm text-gray-600 flex items-center mt-1">
                  <MapPin size={12} className="mr-1" />
                  {outlet.location}
                </p>
              </div>
              <Badge variant={
                outlet.status === 'VIP' ? 'gold' :
                outlet.status === 'Problematic' ? 'error' :
                outlet.status === 'New' ? 'info' : 'success'
              } size="sm">
                {outlet.status}
              </Badge>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Assigned Agent</span>
                <span className="text-sm font-medium text-black">{outlet.agent}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Sales Volume</span>
                <span className="text-sm font-semibold text-green-600">
                  ₹{(outlet.salesVolume / 1000).toFixed(0)}K
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Visit Frequency</span>
                <span className="text-sm font-medium text-black">Every {outlet.visitFrequency} days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Last Visit</span>
                <span className="text-sm font-medium text-black">{outlet.lastVisit}</span>
              </div>
            </div>

            {outlet.exceptionCount > 0 && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg mb-4">
                <div className="flex items-center space-x-2">
                  <AlertCircle size={16} className="text-red-500" />
                  <span className="text-sm font-medium text-red-800">
                    {outlet.exceptionCount} active exceptions
                  </span>
                </div>
              </div>
            )}

            <button className="w-full bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}