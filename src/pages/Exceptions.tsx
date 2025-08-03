import React from 'react';
import { AlertTriangle, Clock, CheckCircle, MessageCircle, User, TrendingUp, MapPin } from 'lucide-react';
import Chart from '../components/UI/Chart';
import Badge from '../components/UI/Badge';
import { mockExceptions } from '../data/mockData';

export default function Exceptions() {
  const getSeverityVariant = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'error';
      case 'High': return 'warning';
      case 'Medium': return 'info';
      default: return 'success';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Resolved':
        return <CheckCircle size={16} className="text-green-500" />;
      case 'In Progress':
        return <Clock size={16} className="text-yellow-500" />;
      default:
        return <AlertTriangle size={16} className="text-red-500" />;
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Exception Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <AlertTriangle size={24} className="text-red-500" />
            <div>
              <p className="text-2xl font-bold text-black">15</p>
              <p className="text-sm text-gray-600">Open Issues</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <Clock size={24} className="text-yellow-500" />
            <div>
              <p className="text-2xl font-bold text-black">8</p>
              <p className="text-sm text-gray-600">In Progress</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <CheckCircle size={24} className="text-green-500" />
            <div>
              <p className="text-2xl font-bold text-black">42</p>
              <p className="text-sm text-gray-600">Resolved Today</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3">
            <TrendingUp size={24} className="text-blue-500" />
            <div>
              <p className="text-2xl font-bold text-black">3</p>
              <p className="text-sm text-gray-600">Predictive Alerts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6">
        <div className="flex space-x-4">
          {['All', 'Today', 'Tomorrow', 'Critical', 'Predictive'].map((filter) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === 'All'
                  ? 'bg-black text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Exception Cards */}
      <div className="space-y-4">
        {mockExceptions.map((exception) => (
          <div
            key={exception.id}
            className={`bg-white rounded-lg shadow-md p-6 border-l-4 hover:shadow-lg transition-shadow ${
              exception.severity === 'Critical' ? 'border-red-500' :
              exception.severity === 'High' ? 'border-orange-500' :
              exception.severity === 'Medium' ? 'border-yellow-500' : 'border-green-500'
            } ${exception.predictive ? 'bg-gradient-to-r from-purple-50 to-white' : ''}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                {getStatusIcon(exception.status)}
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-black">{exception.type}</h3>
                    <Badge variant={getSeverityVariant(exception.severity)} size="sm">
                      {exception.severity}
                    </Badge>
                    {exception.predictive && (
                      <Badge variant="info" size="sm">Predictive</Badge>
                    )}
                  </div>
                  <p className="text-gray-700 mb-2">{exception.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{exception.agent}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin size={14} />
                      <span>{exception.outlet}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>{new Date(exception.timestamp).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Badge
                  variant={
                    exception.status === 'Resolved' ? 'success' :
                    exception.status === 'In Progress' ? 'warning' : 'error'
                  }
                  size="sm"
                >
                  {exception.status}
                </Badge>
              </div>
            </div>

            {exception.predictive && (
              <div className="p-3 bg-purple-100 border border-purple-200 rounded-lg mb-4">
                <p className="text-sm text-purple-800 font-medium">
                  ⚡ Likely to impact next week's sales - Immediate action recommended
                </p>
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <button className="px-3 py-1.5 bg-black text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
                  Take Action
                </button>
                <button className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition-colors">
                  Assign
                </button>
              </div>
              
              <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors">
                <MessageCircle size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}