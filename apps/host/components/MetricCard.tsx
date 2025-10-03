import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  subtitle: string;
  icon: string;
  bgColor: string;
  iconColor: string;
}

export default function MetricCard({
  title,
  value,
  change,
  subtitle,
  icon,
  bgColor,
  iconColor
}: MetricCardProps) {
  const isPositive = change > 0;
  const changePrefix = isPositive ? '+' : '';
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600';

  return (
    <div className={`${bgColor} rounded-xl p-6 shadow-sm border border-gray-100`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold text-gray-900">{value}</span>
            <span className={`text-sm font-medium ${changeColor}`}>
              {changePrefix}{change}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
        </div>
        <div className={`${iconColor} p-2 rounded-lg`}>
          <span className="text-xl">{icon}</span>
        </div>
      </div>
    </div>
  );
}