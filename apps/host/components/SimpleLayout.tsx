import React from 'react';

interface SimpleLayoutProps {
  children: React.ReactNode;
  title?: string;
  showExportButton?: boolean;
  currentPath?: string;
}

export default function SimpleLayout({ 
  children, 
  title = "Overview", 
  showExportButton = true,
  currentPath = "/"
}: SimpleLayoutProps) {
  const getCurrentDateTime = () => {
    const now = new Date();
    return "Friday, October 3, 2025 at 08:19 AM";
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-screen">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-semibold text-gray-900">SIYA APPS</span>
          </div>
          <button className="p-1 rounded-md hover:bg-gray-100 transition-colors">
            <svg
              className="w-4 h-4 text-gray-600"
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
        <nav className="flex-1 p-3 space-y-1">
          <a href="/" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">📊</span>
            <span>Overview</span>
          </a>
          <a href="/fuel-oil-analysis" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/fuel-oil-analysis' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">⛽</span>
            <span>Fuel Oil Analysis</span>
          </a>
          <a href="/lube-oil-analysis" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/lube-oil-analysis' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">🛢️</span>
            <span>Lube Oil Analysis</span>
          </a>
          <a href="/eta-monitoring" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/eta-monitoring' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">🚢</span>
            <span>ETA Monitoring</span>
          </a>
          <a href="/survey-monitoring" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/survey-monitoring' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">📋</span>
            <span>Survey Monitoring</span>
          </a>
          <a href="/psc" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/psc' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">🏛️</span>
            <span>PSC</span>
          </a>
          <a href="/safety-culture" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/safety-culture' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">🦺</span>
            <span>Safety Culture</span>
          </a>
          <a href="/purchase" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/purchase' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">🛒</span>
            <span>Purchase Management</span>
          </a>
          <a href="/pms-dashboard" className={`flex items-center px-3 py-2.5 rounded-lg text-sm font-medium ${currentPath === '/pms-dashboard' ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-100'}`}>
            <span className="text-base mr-3">⚙️</span>
            <span>PMS Dashboard</span>
          </a>
        </nav>
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-1">{title}</h1>
              <p className="text-sm text-gray-500">
                {getCurrentDateTime()}
              </p>
            </div>
            {showExportButton && (
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg flex items-center space-x-2 transition-colors font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Export Report</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}