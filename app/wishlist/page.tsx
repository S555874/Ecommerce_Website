'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useWishlistStore } from '@/lib/store/wishlist'
import { useEffect, useState } from 'react'
import { formatPrice } from '@/lib/utils'

interface Product {
  id: string
  name: string
  slug: string
  price: number
  comparePrice?: number
  images: string[]
  stock: number
}

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In a real app, fetch product details from API
    // For now, we'll just show the IDs
    setLoading(false)
  }, [items])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mb-4 text-3xl font-bold">Your Wishlist is Empty</h1>
          <p className="mb-8 text-slate-600">
            Start adding products to your wishlist to save them for later.
          </p>
          <Link href="/products">
            <Button size="lg">Browse Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">My Wishlist</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((productId) => (
          <Card key={productId}>
            <CardContent className="p-4">
              <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-slate-100">
                {/* Product image would go here */}
                <div className="flex h-full items-center justify-center text-slate-400">
                  Product {productId.slice(0, 8)}
                </div>
              </div>
              
              <Button
                variant="destructive"
                className="w-full"
                onClick={() => removeItem(productId)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Remove
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
