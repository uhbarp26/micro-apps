'use client';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Test the purchase micro-frontend loading
const PurchaseDashboard = dynamic(() => import('purchase/PurchaseDashboard'), {
  ssr: false,
  loading: () => <div>Loading Purchase Dashboard...</div>,
});

export default function TestPurchase() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Testing Purchase Micro-Frontend</h1>
      <div className="border-2 border-dashed border-gray-300 p-4 rounded-lg">
        <h2 className="text-lg font-semibold mb-2">Purchase Dashboard (from localhost:3001):</h2>
        <Suspense fallback={<div>Loading...</div>}>
          <PurchaseDashboard />
        </Suspense>
      </div>
    </div>
  );
}