'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { id: 'overview', label: 'Overview', href: '/', icon: '📊' },
  { id: 'fuel-oil-analysis', label: 'Fuel Oil Analysis', href: '/fuel-oil-analysis', icon: '⛽' },
  { id: 'lube-oil-analysis', label: 'Lube Oil Analysis', href: '/lube-oil-analysis', icon: '🛢️' },
  { id: 'eta-monitoring', label: 'ETA Monitoring', href: '/eta-monitoring', icon: '🚢' },
  { id: 'survey-monitoring', label: 'Survey Monitoring', href: '/survey-monitoring', icon: '📋' },
  { id: 'psc', label: 'PSC', href: '/psc', icon: '🏛️' },
  { id: 'safety-culture', label: 'Safety Culture', href: '/safety-culture', icon: '🦺' },
  { id: 'purchase-management', label: 'Purchase Management', href: '/purchase', icon: '🛒' },
  { id: 'pms-dashboard', label: 'PMS Dashboard', href: '/pms-dashboard', icon: '⚙️' },
];

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const router = useRouter();

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    } flex flex-col h-screen`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          {!isCollapsed && (
            <span className="font-semibold text-gray-900">SIYA APPS</span>
          )}
        </div>
        <button
          onClick={onToggle}
          className="p-1 rounded-md hover:bg-gray-100 transition-colors"
        >
          <svg
            className={`w-4 h-4 text-gray-600 transition-transform ${
              isCollapsed ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {menuItems.map((item) => {
          const isActive = router.pathname === item.href;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg mr-3">{item.icon}</span>
              {!isCollapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}