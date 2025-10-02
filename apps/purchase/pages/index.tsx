export default function PurchasePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Purchase Management
        </h1>
        <p className="text-gray-600">
          Manage purchase orders, requisitions, and vendor relationships
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 border rounded">
          <h3 className="text-lg font-semibold mb-2">Total Orders</h3>
          <p className="text-3xl font-bold text-blue-600">3</p>
        </div>
        
        <div className="p-6 border rounded">
          <h3 className="text-lg font-semibold mb-2">Total Value</h3>
          <p className="text-3xl font-bold text-green-600">$55,500</p>
        </div>
        
        <div className="p-6 border rounded">
          <h3 className="text-lg font-semibold mb-2">Pending Orders</h3>
          <p className="text-3xl font-bold text-yellow-600">1</p>
        </div>
      </div>

      <div className="p-6 border rounded">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Purchase Orders</h2>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            New Purchase Order
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">Purchase Order</th>
                <th className="text-left p-2">Vendor</th>
                <th className="text-left p-2">Amount</th>
                <th className="text-left p-2">Status</th>
                <th className="text-left p-2">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2">PO-001</td>
                <td className="p-2">Marine Supply Co.</td>
                <td className="p-2">$15,000</td>
                <td className="p-2"><span className="bg-green-100 text-green-800 px-2 py-1 rounded">approved</span></td>
                <td className="p-2">2024-01-15</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">PO-002</td>
                <td className="p-2">Ship Equipment Ltd.</td>
                <td className="p-2">$32,000</td>
                <td className="p-2"><span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">pending</span></td>
                <td className="p-2">2024-01-20</td>
              </tr>
              <tr className="border-b">
                <td className="p-2">PO-003</td>
                <td className="p-2">Port Services Inc.</td>
                <td className="p-2">$8,500</td>
                <td className="p-2"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">delivered</span></td>
                <td className="p-2">2024-01-10</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}