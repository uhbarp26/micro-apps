import React from 'react';
import MetricCard from './MetricCard';

const metricsData = [
  {
    title: 'Valid Certificates',
    value: '94%',
    change: 2,
    subtitle: 'from last month',
    icon: '✓',
    bgColor: 'bg-blue-50',
    iconColor: 'bg-blue-100 text-blue-600'
  },
  {
    title: 'Fuel Quality Index',
    value: '87',
    change: -3,
    subtitle: 'from last analysis',
    icon: '⚗️',
    bgColor: 'bg-yellow-50',
    iconColor: 'bg-yellow-100 text-yellow-600'
  },
  {
    title: 'Lube Oil Samples',
    value: '18',
    change: 5,
    subtitle: 'pending analysis',
    icon: '🧪',
    bgColor: 'bg-cyan-50',
    iconColor: 'bg-cyan-100 text-cyan-600'
  },
  {
    title: 'PMS Completion',
    value: '78%',
    change: -4,
    subtitle: 'from target',
    icon: '📅',
    bgColor: 'bg-purple-50',
    iconColor: 'bg-purple-100 text-purple-600'
  },
  {
    title: 'Purchase Requests',
    value: '27',
    change: 8,
    subtitle: 'pending approval',
    icon: '🛒',
    bgColor: 'bg-indigo-50',
    iconColor: 'bg-indigo-100 text-indigo-600'
  },
  {
    title: 'Safety Score',
    value: '85%',
    change: 3,
    subtitle: 'improvement',
    icon: '🔒',
    bgColor: 'bg-orange-50',
    iconColor: 'bg-orange-100 text-orange-600'
  }
];

export default function DashboardMetrics() {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Dashboard Metrics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metricsData.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            subtitle={metric.subtitle}
            icon={metric.icon}
            bgColor={metric.bgColor}
            iconColor={metric.iconColor}
          />
        ))}
      </div>
    </div>
  );
}