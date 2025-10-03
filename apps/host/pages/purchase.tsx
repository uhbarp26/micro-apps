'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import SimpleLayout from '../components/SimpleLayout';

// Dynamically import the purchase dashboard component from the remote
const PurchaseDashboard = dynamic(() => import('purchase/PurchaseDashboard'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center min-h-96">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-3"></div>
        <p className="text-gray-600 text-sm">Loading Purchase Management...</p>
      </div>
    </div>
  ),
});

export default function Purchase() {
  return (
    <SimpleLayout title="Purchase Management" showExportButton={true} currentPath="/purchase">
      <div className="space-y-6">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-3"></div>
              <p className="text-gray-600 text-sm">Loading Purchase Management...</p>
            </div>
          </div>
        }>
          <PurchaseDashboard />
        </Suspense>
      </div>
    </SimpleLayout>
  );
}