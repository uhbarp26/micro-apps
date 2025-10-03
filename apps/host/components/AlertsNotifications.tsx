'use client';
import React, { useState } from 'react';

interface Alert {
  id: string;
  type: 'warning' | 'critical';
  title: string;
  description: string;
  time: string;
  category: string;
}

const alertsData: Alert[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Certificate Expiring Soon',
    description: 'Vessel "Sea Pioneer" has 3 certificates expiring within 30 days',
    time: '1 hour ago',
    category: 'Class & Survey'
  },
  {
    id: '2',
    type: 'critical',
    title: 'Fuel Oil Analysis Critical',
    description: 'Latest fuel oil analysis shows critical parameters requiring immediate attention',
    time: '2 hours ago',
    category: 'Technical'
  }
];

export default function AlertsNotifications() {
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);

  const toggleAlert = (alertId: string) => {
    setExpandedAlert(expandedAlert === alertId ? null : alertId);
  };

  const getAlertIcon = (type: 'warning' | 'critical') => {
    return type === 'warning' ? '⚠️' : '🚨';
  };

  const getAlertColors = (type: 'warning' | 'critical') => {
    return type === 'warning' 
      ? 'bg-yellow-50 border-yellow-200' 
      : 'bg-red-50 border-red-200';
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Alerts & Notifications</h2>
      <div className="space-y-3">
        {alertsData.map((alert) => (
          <div
            key={alert.id}
            className={`${getAlertColors(alert.type)} border rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-sm`}
            onClick={() => toggleAlert(alert.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <span className="text-lg mt-0.5">{getAlertIcon(alert.type)}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900">{alert.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                  {expandedAlert === alert.id && (
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {alert.category}
                        </span>
                        <button className="text-blue-600 hover:text-blue-700 font-medium">
                          View Details →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2 ml-4">
                <span className="text-xs text-gray-500 whitespace-nowrap">{alert.time}</span>
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform ${
                    expandedAlert === alert.id ? 'rotate-90' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}