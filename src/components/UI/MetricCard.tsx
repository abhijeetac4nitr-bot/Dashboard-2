import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { KPI } from '../../types/sales';

interface MetricCardProps {
  kpi: KPI;
  className?: string;
}

export default function MetricCard({ kpi, className = '' }: MetricCardProps) {
  const getTrendIcon = () => {
    switch (kpi.trend) {
      case 'up':
        return <TrendingUp size={16} className="text-green-600" />;
      case 'down':
        return <TrendingDown size={16} className="text-red-600" />;
      default:
        return <Minus size={16} className="text-gray-500" />;
    }
  };

  const getTrendColor = () => {
    switch (kpi.trend) {
      case 'up':
        return 'text-green-600';
      case 'down':
        return 'text-red-600';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-600">{kpi.label}</h3>
        {getTrendIcon()}
      </div>
      
      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold text-black">{kpi.value}</span>
        <div className={`flex items-center text-sm font-medium ${getTrendColor()}`}>
          <span>{kpi.change > 0 ? '+' : ''}{kpi.change}%</span>
        </div>
      </div>
    </div>
  );
}