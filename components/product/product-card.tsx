'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart } from 'lucide-react'
import { formatPrice, calculateDiscount } from '@/lib/utils'
import { useCartStore } from '@/lib/store/cart'
import { useWishlistStore } from '@/lib/store/wishlist'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import toast from 'react-hot-toast'

interface ProductCardProps {
  product: {
    id: string
    name: string
    slug: string
    price: number
    comparePrice?: number | null
    images: string[]
    stock: number
    categoryId: string
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addItem)
  const { isInWishlist, addItem, removeItem } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const discount = product.comparePrice
    ? calculateDiscount(Number(product.price), Number(product.comparePrice))
    : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (product.stock === 0) {
      toast.error('Product is out of stock')
      return
    }

    addToCart({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.images[0],
      quantity: 1,
      stock: product.stock,
    })
    toast.success('Added to cart!')
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (inWishlist) {
      removeItem(product.id)
      toast.success('Removed from wishlist')
    } else {
      addItem(product.id)
      toast.success('Added to wishlist')
    }
  }

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white transition-shadow hover:shadow-lg">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <Image
            src={product.images[0] || '/placeholder.png'}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Badges */}
          <div className="absolute left-2 top-2 flex flex-col gap-2">
            {discount > 0 && (
              <Badge variant="destructive">{discount}% OFF</Badge>
            )}
            {product.stock === 0 && (
              <Badge variant="secondary">Out of Stock</Badge>
            )}
          </div>

          {/* Wishlist button */}
          <button
            onClick={handleWishlist}
            className="absolute right-2 top-2 rounded-full bg-white p-2 shadow-md transition-colors hover:bg-slate-100"
          >
            <Heart
              className={`h-5 w-5 ${
                inWishlist ? 'fill-red-500 text-red-500' : 'text-slate-600'
              }`}
            />
          </button>

          {/* Quick add to cart */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full transition-transform group-hover:translate-y-0">
            <Button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full rounded-none"
              size="lg"
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="mb-2 font-medium text-slate-900 line-clamp-2">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-900">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && (
              <span className="text-sm text-slate-500 line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>

          {product.stock > 0 && product.stock < 10 && (
            <p className="mt-2 text-xs text-orange-600">
              Only {product.stock} left in stock
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}
