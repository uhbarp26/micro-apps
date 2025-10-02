import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Dynamically import the purchase module from the remote
const PurchasePage = dynamic(() => import('purchase/PurchasePage'), {
  ssr: false,
});

const PurchaseLoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    minHeight: '100vh',
    padding: '20px'
  }}>
    <div style={{
      border: '4px solid #f3f3f3',
      borderTop: '4px solid #3498db',
      borderRadius: '50%',
      width: '50px',
      height: '50px',
      animation: 'spin 2s linear infinite'
    }}>
    </div>
    <style jsx>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

export default function Purchase() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<PurchaseLoadingFallback />}>
        <div className="container mx-auto px-4 py-8">
          <PurchasePage />
        </div>
      </Suspense>
    </div>
  );
}