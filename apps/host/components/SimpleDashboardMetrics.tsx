import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  subtitle: string;
  icon: string;
  bgColor: string;
  iconBgColor: string;
  iconTextColor: string;
}

function MetricCard({
  title,
  value,
  change,
  subtitle,
  icon,
  bgColor,
  iconBgColor,
  iconTextColor
}: MetricCardProps) {
  const isPositive = change > 0;
  const changePrefix = isPositive ? '+' : '';
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600';

  return (
    <div className={`${bgColor} rounded-xl p-6 shadow-sm border border-gray-100`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-600 mb-3">{title}</h3>
          <div className="flex items-baseline space-x-2 mb-1">
            <span className="text-3xl font-bold text-gray-900">{value}</span>
            <span className={`text-sm font-semibold ${changeColor}`}>
              {changePrefix}{change}
            </span>
          </div>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
        <div className={`${iconBgColor} p-3 rounded-xl`}>
          <span className={`text-2xl ${iconTextColor}`}>{icon}</span>
        </div>
      </div>
    </div>
  );
}

const metricsData = [
  {
    title: 'Valid Certificates',
    value: '94%',
    change: 2,
    subtitle: 'from last month',
    icon: '✓',
    bgColor: 'bg-blue-50',
    iconBgColor: 'bg-blue-100',
    iconTextColor: 'text-blue-600'
  },
  {
    title: 'Fuel Quality Index',
    value: '87',
    change: -3,
    subtitle: 'from last analysis',
    icon: '⚗️',
    bgColor: 'bg-yellow-50',
    iconBgColor: 'bg-yellow-100',
    iconTextColor: 'text-yellow-600'
  },
  {
    title: 'Lube Oil Samples',
    value: '18',
    change: 5,
    subtitle: 'pending analysis',
    icon: '🧪',
    bgColor: 'bg-cyan-50',
    iconBgColor: 'bg-cyan-100',
    iconTextColor: 'text-cyan-600'
  },
  {
    title: 'PMS Completion',
    value: '78%',
    change: -4,
    subtitle: 'from target',
    icon: '📅',
    bgColor: 'bg-purple-50',
    iconBgColor: 'bg-purple-100',
    iconTextColor: 'text-purple-600'
  },
  {
    title: 'Purchase Requests',
    value: '27',
    change: 8,
    subtitle: 'pending approval',
    icon: '🛒',
    bgColor: 'bg-indigo-50',
    iconBgColor: 'bg-indigo-100',
    iconTextColor: 'text-indigo-600'
  },
  {
    title: 'Safety Score',
    value: '85%',
    change: 3,
    subtitle: 'improvement',
    icon: '🔒',
    bgColor: 'bg-orange-50',
    iconBgColor: 'bg-orange-100',
    iconTextColor: 'text-orange-600'
  }
];

export default function SimpleDashboardMetrics() {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Dashboard Metrics</h2>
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
            iconBgColor={metric.iconBgColor}
            iconTextColor={metric.iconTextColor}
          />
        ))}
      </div>
    </div>
  );
}