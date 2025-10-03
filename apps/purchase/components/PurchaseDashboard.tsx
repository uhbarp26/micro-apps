import { Card, Button, Badge } from "@repo/ui";

export default function PurchaseDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <h3 className="text-sm font-medium text-gray-500">Total Orders -test</h3>
          <p className="text-2xl font-bold text-gray-900">127</p>
          <p className="text-sm text-green-600">+12% from last month</p>
        </Card>
        
        <Card className="p-4">
          <h3 className="text-sm font-medium text-gray-500">Pending Approval</h3>
          <p className="text-2xl font-bold text-gray-900">23</p>
          <p className="text-sm text-yellow-600">Requires attention</p>
        </Card>
        
        <Card className="p-4">
          <h3 className="text-sm font-medium text-gray-500">Total Value</h3>
          <p className="text-2xl font-bold text-gray-900">$2.4M</p>
          <p className="text-sm text-green-600">+8% from last month</p>
        </Card>
        
        <Card className="p-4">
          <h3 className="text-sm font-medium text-gray-500">Vendors</h3>
          <p className="text-2xl font-bold text-gray-900">45</p>
          <p className="text-sm text-gray-500">Active suppliers</p>
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Recent Purchase Orders</h2>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        
        <div className="space-y-3">
          {[
            { id: "PO-2024-001", vendor: "Marine Supply Co.", amount: 15000, status: "approved" },
            { id: "PO-2024-002", vendor: "Ship Equipment Ltd.", amount: 32000, status: "pending" },
            { id: "PO-2024-003", vendor: "Port Services Inc.", amount: 8500, status: "delivered" }
          ].map((order) => (
            <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">{order.id}</p>
                <p className="text-sm text-gray-500">{order.vendor}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">${order.amount.toLocaleString()}</p>
                <Badge 
                  variant={
                    order.status === "approved" ? "success" :
                    order.status === "pending" ? "warning" :
                    "default"
                  }
                  size="sm"
                >
                  {order.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}