'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent, DataTable } from '@siya/design-system';
import { UserVesselDropdown } from './UserVesselDropdown';
import { 
  PurchaseData, 
  purchaseColumns, 
  purchaseRowActions, 
  purchaseExportConfig 
} from '../config/purchaseConfig';
import { 
  FileText, 
  DollarSign, 
  Package, 
  MessageSquare, 
  Quote, 
  ShoppingCart, 
  Truck, 
  Receipt, 
  Send, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  TrendingUp
} from 'lucide-react';

// Mock purchase data matching the exact structure from original
const mockPurchaseData: PurchaseData[] = [
  {
    SHIP_CODE: 'ATLSTAR',
    SHIP_NAME: 'MV Atlantic Star',
    REQ_NUMBER: 'REQ-2024-001',
    REQ_DATE: '2024-01-15',
    REQ_DOCUMENT_ID: 'DOC-001',
    PRIORITY: 'A',
    CREATED_BY: 'John Smith',
    EQUIPMENT_NAME: 'Main Engine Parts',
    ACCOUNT_NAME: 'Engine Maintenance',
    DOCUMENT_STATUS: 'APPROVED',
    ITEM_COUNT: 25,
    TOTAL_VALUE: 15000,
    RFQ_NUMBER: 'RFQ-2024-001',
    RFQ_DATE: '2024-01-16',
    QUOTATION_COUNT: 3,
    MIN_QUOTE: 14000,
    MAX_QUOTE: 16500,
    AVG_QUOTE: 15200,
    PO_COUNT: 1,
    PO_TOTAL: 15000,
    FIRST_DELIVERY_DATE: '2024-01-25',
    LAST_DELIVERY_DATE: '2024-01-25',
    DELIVERY_COUNT: 1,
    FIRST_RECEIPT_DATE: '2024-01-26',
    LAST_RECEIPT_DATE: '2024-01-26',
    RECEIPT_COUNT: 1,
    DELIVERED_COUNT: 25,
    INVOICE_COUNT: 1,
    INVOICE_AMOUNT: 15000,
    STATUS: 'delivered'
  },
  {
    SHIP_CODE: 'PACDAWN',
    SHIP_NAME: 'MV Pacific Dawn',
    REQ_NUMBER: 'REQ-2024-002',
    REQ_DATE: '2024-01-14',
    REQ_DOCUMENT_ID: 'DOC-002',
    PRIORITY: 'B',
    CREATED_BY: 'Sarah Johnson',
    EQUIPMENT_NAME: 'Navigation Equipment',
    ACCOUNT_NAME: 'Bridge Equipment',
    DOCUMENT_STATUS: 'REVIEWED',
    ITEM_COUNT: 12,
    TOTAL_VALUE: 8500,
    RFQ_NUMBER: 'RFQ-2024-002',
    RFQ_DATE: '2024-01-15',
    QUOTATION_COUNT: 2,
    MIN_QUOTE: 8200,
    MAX_QUOTE: 8800,
    AVG_QUOTE: 8500,
    PO_COUNT: 1,
    PO_TOTAL: 8500,
    FIRST_DELIVERY_DATE: '2024-01-24',
    DELIVERY_COUNT: 1,
    FIRST_RECEIPT_DATE: '2024-01-25',
    RECEIPT_COUNT: 1,
    DELIVERED_COUNT: 12,
    INVOICE_COUNT: 1,
    INVOICE_AMOUNT: 8500,
    STATUS: 'ordered'
  },
  {
    SHIP_CODE: 'OCEBRE',
    SHIP_NAME: 'MV Ocean Breeze',
    REQ_NUMBER: 'REQ-2024-003',
    REQ_DATE: '2024-01-13',
    REQ_DOCUMENT_ID: 'DOC-003',
    PRIORITY: 'C',
    CREATED_BY: 'Mike Wilson',
    EQUIPMENT_NAME: 'Deck Equipment',
    ACCOUNT_NAME: 'Deck Maintenance',
    DOCUMENT_STATUS: 'AUTHORIZED',
    ITEM_COUNT: 8,
    TOTAL_VALUE: 3200,
    RFQ_NUMBER: 'RFQ-2024-003',
    RFQ_DATE: '2024-01-14',
    QUOTATION_COUNT: 4,
    MIN_QUOTE: 3000,
    MAX_QUOTE: 3500,
    AVG_QUOTE: 3250,
    PO_COUNT: 1,
    PO_TOTAL: 3200,
    FIRST_DELIVERY_DATE: '2024-01-23',
    DELIVERY_COUNT: 1,
    FIRST_RECEIPT_DATE: '2024-01-24',
    RECEIPT_COUNT: 1,
    DELIVERED_COUNT: 8,
    INVOICE_COUNT: 1,
    INVOICE_AMOUNT: 3200,
    STATUS: 'delivered'
  },
  {
    SHIP_CODE: 'NORWIN',
    SHIP_NAME: 'MV Northern Wind',
    REQ_NUMBER: 'REQ-2024-004',
    REQ_DATE: '2024-01-12',
    REQ_DOCUMENT_ID: 'DOC-004',
    PRIORITY: 'A',
    CREATED_BY: 'Lisa Chen',
    EQUIPMENT_NAME: 'Safety Equipment',
    ACCOUNT_NAME: 'Safety & Security',
    DOCUMENT_STATUS: 'CREATED',
    ITEM_COUNT: 35,
    TOTAL_VALUE: 22000,
    RFQ_NUMBER: 'RFQ-2024-004',
    QUOTATION_COUNT: 1,
    MIN_QUOTE: 22000,
    MAX_QUOTE: 22000,
    AVG_QUOTE: 22000,
    PO_COUNT: 0,
    PO_TOTAL: 0,
    DELIVERY_COUNT: 0,
    RECEIPT_COUNT: 0,
    DELIVERED_COUNT: 0,
    INVOICE_COUNT: 0,
    INVOICE_AMOUNT: 0,
    STATUS: 'quoted'
  },
  {
    SHIP_CODE: 'SOUSTAR',
    SHIP_NAME: 'MV Southern Star',
    REQ_NUMBER: 'REQ-2024-005',
    REQ_DATE: '2024-01-11',
    REQ_DOCUMENT_ID: 'DOC-005',
    PRIORITY: 'B',
    CREATED_BY: 'David Brown',
    EQUIPMENT_NAME: 'Engine Room Equipment',
    ACCOUNT_NAME: 'Engine Room',
    DOCUMENT_STATUS: 'CREATED',
    ITEM_COUNT: 18,
    TOTAL_VALUE: 12500,
    QUOTATION_COUNT: 0,
    MIN_QUOTE: 0,
    MAX_QUOTE: 0,
    AVG_QUOTE: 0,
    PO_COUNT: 0,
    PO_TOTAL: 0,
    DELIVERY_COUNT: 0,
    RECEIPT_COUNT: 0,
    DELIVERED_COUNT: 0,
    INVOICE_COUNT: 0,
    INVOICE_AMOUNT: 0,
    STATUS: 'submitted'
  }
];

// Metric card configuration with icons and colors
const metricConfigs = [
  {
    key: 'totalRequisitions',
    label: 'Total Requisitions',
    icon: FileText,
    color: 'blue',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    textColor: 'text-blue-700'
  },
  {
    key: 'totalValue',
    label: 'Total Value',
    icon: DollarSign,
    color: 'green',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600',
    textColor: 'text-green-700',
    format: 'currency'
  },
  {
    key: 'totalItems',
    label: 'Total Items',
    icon: Package,
    color: 'purple',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    textColor: 'text-purple-700'
  },
  {
    key: 'totalRFQs',
    label: 'RFQs',
    icon: MessageSquare,
    color: 'orange',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
    textColor: 'text-orange-700'
  },
  {
    key: 'totalQuotations',
    label: 'Quotations',
    icon: Quote,
    color: 'pink',
    bgColor: 'bg-pink-50',
    iconColor: 'text-pink-600',
    textColor: 'text-pink-700'
  },
  {
    key: 'totalPOs',
    label: 'Purchase Orders',
    icon: ShoppingCart,
    color: 'indigo',
    bgColor: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    textColor: 'text-indigo-700'
  },
  {
    key: 'totalPOValue',
    label: 'PO Value',
    icon: TrendingUp,
    color: 'teal',
    bgColor: 'bg-teal-50',
    iconColor: 'text-teal-600',
    textColor: 'text-teal-700',
    format: 'currency'
  },
  {
    key: 'totalDelivered',
    label: 'Items Delivered',
    icon: Truck,
    color: 'green',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    textColor: 'text-emerald-700'
  },
  {
    key: 'totalInvoiceAmount',
    label: 'Invoice Amount',
    icon: Receipt,
    color: 'emerald',
    bgColor: 'bg-lime-50',
    iconColor: 'text-lime-600',
    textColor: 'text-lime-700',
    format: 'currency'
  },
  {
    key: 'submittedCount',
    label: 'Submitted',
    icon: Send,
    color: 'gray',
    bgColor: 'bg-gray-50',
    iconColor: 'text-gray-600',
    textColor: 'text-gray-700'
  },
  {
    key: 'rfqCount',
    label: 'RFQ Status',
    icon: Clock,
    color: 'slate',
    bgColor: 'bg-slate-50',
    iconColor: 'text-slate-600',
    textColor: 'text-slate-700'
  },
  {
    key: 'quotedCount',
    label: 'Quoted',
    icon: AlertCircle,
    color: 'amber',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600',
    textColor: 'text-amber-700'
  },
  {
    key: 'orderedCount',
    label: 'Ordered',
    icon: CheckCircle,
    color: 'blue',
    bgColor: 'bg-sky-50',
    iconColor: 'text-sky-600',
    textColor: 'text-sky-700'
  }
];

const SiyaPurchaseDashboard = () => {
  const [selectedVessel, setSelectedVessel] = useState<string>('');
  const [filteredData, setFilteredData] = useState<PurchaseData[]>(mockPurchaseData);

  // Filter data based on selected vessel
  useEffect(() => {
    let filtered = mockPurchaseData;

    if (selectedVessel && selectedVessel !== 'all') {
      filtered = filtered.filter(record => 
        record.SHIP_NAME.toLowerCase().includes(selectedVessel.toLowerCase()) ||
        record.SHIP_CODE === selectedVessel
      );
    }

    setFilteredData(filtered);
  }, [selectedVessel]);

  // Calculate business metrics exactly as in original
  const calculateMetrics = () => {
    const totalRequisitions = filteredData.length;
    const totalValue = filteredData.reduce((sum, record) => sum + record.TOTAL_VALUE, 0);
    const totalItems = filteredData.reduce((sum, record) => sum + record.ITEM_COUNT, 0);
    const totalRFQs = filteredData.filter(record => record.RFQ_NUMBER).length;
    const totalQuotations = filteredData.reduce((sum, record) => sum + record.QUOTATION_COUNT, 0);
    const totalPOs = filteredData.reduce((sum, record) => sum + record.PO_COUNT, 0);
    const totalPOValue = filteredData.reduce((sum, record) => sum + record.PO_TOTAL, 0);
    const totalDelivered = filteredData.reduce((sum, record) => sum + record.DELIVERED_COUNT, 0);
    const totalInvoiceAmount = filteredData.reduce((sum, record) => sum + record.INVOICE_AMOUNT, 0);
    
    // Status counts
    const submittedCount = filteredData.filter(record => record.STATUS === 'submitted').length;
    const rfqCount = filteredData.filter(record => record.STATUS === 'rfq').length;
    const quotedCount = filteredData.filter(record => record.STATUS === 'quoted').length;
    const orderedCount = filteredData.filter(record => record.STATUS === 'ordered').length;
    const deliveredCount = filteredData.filter(record => record.STATUS === 'delivered').length;

    return {
      totalRequisitions,
      totalValue,
      totalItems,
      totalRFQs,
      totalQuotations,
      totalPOs,
      totalPOValue,
      totalDelivered,
      totalInvoiceAmount,
      submittedCount,
      rfqCount,
      quotedCount,
      orderedCount,
      deliveredCount
    };
  };

  const metrics = calculateMetrics();

  const formatValue = (value: number, format?: string) => {
    if (format === 'currency') {
      return `$${value.toLocaleString()}`;
    }
    return value.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="p-6 max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">Purchase Dashboard</h1>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <p className="text-gray-600 text-sm">Real-time purchase management and tracking</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:w-auto lg:min-w-[320px]">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 block">Select Vessel</label>
                  <UserVesselDropdown 
                    selectedVessel={selectedVessel}
                    onVesselChange={setSelectedVessel}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Business Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4 mb-8">
          {metricConfigs.map((config) => {
            const IconComponent = config.icon;
            const value = metrics[config.key as keyof typeof metrics];
            
            return (
              <Card key={config.key} padding="none" hoverable className="group transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
                <CardContent className="p-4">
                  <div className={`w-10 h-10 ${config.bgColor} rounded-lg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200`}>
                    <IconComponent className={`w-5 h-5 ${config.iconColor}`} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium leading-tight">
                      {config.label}
                    </p>
                    <p className={`text-xl font-bold ${config.textColor} group-hover:scale-105 transition-transform duration-200`}>
                      {formatValue(value as number, config.format)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Enhanced DataTable */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <DataTable<PurchaseData>
            data={filteredData}
            columns={purchaseColumns}
            title="Purchase Requisitions"
            subtitle={`Complete purchase requisition tracking${selectedVessel ? ` for selected vessel` : ' across all vessels'} • ${filteredData.length} total records`}
            searchable={true}
            filterable={true}
            exportable={true}
            exportConfig={purchaseExportConfig}
            rowActions={purchaseRowActions}
            compact={true}
            striped={true}
            bordered={true}
            hoverable={true}
            paginated={true}
            pageSize={25}
            className="border-0 shadow-none"
          />
        </div>
      </div>
    </div>
  );
};

export default SiyaPurchaseDashboard;