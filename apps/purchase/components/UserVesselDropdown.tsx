'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@siya/design-system';
import { ChevronDown, Ship, Check } from 'lucide-react';

interface VesselData {
  id: string;
  vesselCode: string;
  vesselName: string;
  imo?: number;
  status?: string;
}

interface UserVesselDropdownProps {
  selectedVessel: string;
  onVesselChange: (vesselCode: string, vessel?: VesselData | null) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

const UserVesselDropdown: React.FC<UserVesselDropdownProps> = ({
  selectedVessel,
  onVesselChange,
  placeholder = "Select a vessel",
  className = "",
  disabled = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Mock vessels for demo
  const mockVessels: VesselData[] = [
    { id: '1', vesselCode: 'ATLSTAR', vesselName: 'MV Atlantic Star', status: 'active' },
    { id: '2', vesselCode: 'PACDAWN', vesselName: 'MV Pacific Dawn', status: 'active' },
    { id: '3', vesselCode: 'OCEBRE', vesselName: 'MV Ocean Breeze', status: 'active' },
    { id: '4', vesselCode: 'NORWIN', vesselName: 'MV Northern Wind', status: 'active' },
    { id: '5', vesselCode: 'SOUSTAR', vesselName: 'MV Southern Star', status: 'maintenance' },
  ];

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleVesselSelect = (vessel: VesselData) => {
    onVesselChange(vessel.vesselCode, vessel);
    setIsOpen(false);
  };

  const currentVessel = mockVessels.find(v => v.vesselCode === selectedVessel);

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <Button
        variant="ghost"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        leftIcon={<Ship className="w-4 h-4 text-blue-600" />}
        rightIcon={
          <ChevronDown 
            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`} 
          />
        }
        className={`
          w-full justify-between min-w-[300px] h-12
          border-2 border-gray-200 bg-white hover:bg-gray-50 
          hover:border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100
          transition-all duration-200 rounded-lg
          ${isOpen ? 'border-blue-500 ring-2 ring-blue-100' : ''}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {currentVessel ? (
            <>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-gray-900 text-left truncate">
                  {currentVessel.vesselName}
                </div>
                <div className="text-xs text-gray-500 text-left">
                  {currentVessel.vesselCode}
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(currentVessel.status)}`}>
                {currentVessel.status || 'active'}
              </span>
            </>
          ) : (
            <span className="text-gray-500 flex-1 text-left">{placeholder}</span>
          )}
        </div>
      </Button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white border-2 border-gray-200 rounded-lg shadow-xl max-h-80 overflow-hidden">
          <div className="p-2 border-b border-gray-100 bg-gray-50">
            <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
              Available Vessels ({mockVessels.length})
            </p>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {mockVessels.map((vessel) => {
              const isSelected = currentVessel?.vesselCode === vessel.vesselCode;
              
              return (
                <button
                  key={vessel.id}
                  type="button"
                  onClick={() => handleVesselSelect(vessel)}
                  className={`
                    w-full px-4 py-3 text-left hover:bg-blue-50 focus:bg-blue-50 focus:outline-none 
                    transition-all duration-150 border-b border-gray-50 last:border-b-0
                    ${isSelected ? 'bg-blue-50 border-blue-100' : ''}
                    group
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center transition-colors
                        ${isSelected ? 'bg-blue-100' : 'bg-gray-100 group-hover:bg-blue-100'}
                      `}>
                        <Ship className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-gray-500 group-hover:text-blue-600'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`font-medium truncate ${isSelected ? 'text-blue-900' : 'text-gray-900'}`}>
                          {vessel.vesselName}
                        </div>
                        <div className="text-xs text-gray-500 truncate">
                          Code: {vessel.vesselCode}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vessel.status)}`}>
                        {vessel.status || 'active'}
                      </span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="p-2 border-t border-gray-100 bg-gray-50">
            <p className="text-xs text-gray-500 text-center">
              Select a vessel to filter purchase data
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserVesselDropdown;
export { UserVesselDropdown };