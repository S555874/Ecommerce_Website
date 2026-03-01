import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatPrice } from '@/lib/utils'
import { Package, ShoppingCart, Users, DollarSign } from 'lucide-react'

export default function AdminDashboard() {
  const stats = {
    productCount: 10,
    orderCount: 24,
    userCount: 156,
    totalRevenue: 12450.00,
  }

  const recentOrders = [
    { id: '1', orderNumber: 'ORD-2024-001', userName: 'John Doe', status: 'DELIVERED', total: 129.99, date: '2024-12-20' },
    { id: '2', orderNumber: 'ORD-2024-002', userName: 'Jane Smith', status: 'SHIPPED', total: 89.99, date: '2024-12-21' },
    { id: '3', orderNumber: 'ORD-2024-003', userName: 'Bob Wilson', status: 'PROCESSING', total: 249.99, date: '2024-12-22' },
    { id: '4', orderNumber: 'ORD-2024-004', userName: 'Alice Brown', status: 'PENDING', total: 45.99, date: '2024-12-23' },
    { id: '5', orderNumber: 'ORD-2024-005', userName: 'Charlie Davis', status: 'DELIVERED', total: 179.99, date: '2024-12-24' },
  ]

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold">Dashboard</h1>

      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPrice(stats.totalRevenue)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.productCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.orderCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Users</CardTitle>
            <Users className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.userCount}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 text-left text-sm">
                  <th className="pb-3 font-medium">Order #</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Total</th>
                  <th className="pb-3 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-100">
                    <td className="py-3 text-sm">{order.orderNumber}</td>
                    <td className="py-3 text-sm">{order.userName}</td>
                    <td className="py-3 text-sm">
                      <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{order.status}</span>
                    </td>
                    <td className="py-3 text-sm font-medium">{formatPrice(order.total)}</td>
                    <td className="py-3 text-sm text-slate-600">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
