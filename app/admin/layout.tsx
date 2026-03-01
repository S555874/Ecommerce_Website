export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-slate-200 bg-slate-50">
        <div className="p-6">
          <h2 className="text-xl font-bold">Admin Panel</h2>
        </div>
        <nav className="space-y-1 px-3">
          <a href="/admin" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-100">Dashboard</a>
          <a href="/admin/products" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-100">Products</a>
          <a href="/admin/categories" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-100">Categories</a>
          <a href="/admin/orders" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-100">Orders</a>
          <a href="/admin/users" className="block rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-100">Users</a>
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto p-8">{children}</div>
      </main>
    </div>
  )
}
