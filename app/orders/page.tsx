'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Package } from 'lucide-react'

export default function OrdersPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <Package className="mx-auto h-16 w-16 text-slate-400" />
        <h1 className="mt-4 mb-4 text-3xl font-bold">My Orders</h1>
        <p className="mb-8 text-slate-600">
          You haven&apos;t placed any orders yet. Start shopping to see your orders here.
        </p>
        <Link href="/products">
          <Button size="lg">Browse Products</Button>
        </Link>
      </div>
    </div>
  )
}
