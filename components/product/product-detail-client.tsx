'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ShoppingCart, Heart, Star, Truck, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { formatPrice, calculateDiscount } from '@/lib/utils'
import { useCartStore } from '@/lib/store/cart'
import { useWishlistStore } from '@/lib/store/wishlist'
import toast from 'react-hot-toast'

interface Product {
  id: string
  name: string
  description: string
  price: number
  comparePrice?: number | null
  stock: number
  images: string[]
  sku?: string | null
  category: {
    name: string
    slug: string
  }
  reviews: any[]
  avgRating: number
  reviewCount: number
}

export default function ProductDetailClient({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const addToCart = useCartStore((state) => state.addItem)
  const { isInWishlist, addItem, removeItem } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const discount = product.comparePrice
    ? calculateDiscount(product.price, product.comparePrice)
    : 0

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('Product is out of stock')
      return
    }

    addToCart({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity,
      stock: product.stock,
    })
    toast.success('Added to cart!')
  }

  const handleWishlist = () => {
    if (inWishlist) {
      removeItem(product.id)
      toast.success('Removed from wishlist')
    } else {
      addItem(product.id)
      toast.success('Added to wishlist')
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Images */}
        <div>
          <div className="mb-4 aspect-square overflow-hidden rounded-lg border border-slate-200">
            <Image
              src={product.images[selectedImage] || '/placeholder.png'}
              alt={product.name}
              width={600}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
          
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square overflow-hidden rounded-lg border-2 ${
                    selectedImage === index
                      ? 'border-slate-900'
                      : 'border-slate-200'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    width={150}
                    height={150}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="mb-4">
            <Badge variant="secondary">{product.category.name}</Badge>
          </div>

          <h1 className="mb-4 text-3xl font-bold">{product.name}</h1>

          {/* Rating */}
          <div className="mb-4 flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${
                    i < Math.floor(product.avgRating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-slate-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-slate-600">
              {product.avgRating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-6 flex items-center gap-3">
            <span className="text-3xl font-bold">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && (
              <>
                <span className="text-xl text-slate-500 line-through">
                  {formatPrice(product.comparePrice)}
                </span>
                <Badge variant="destructive">{discount}% OFF</Badge>
              </>
            )}
          </div>

          <p className="mb-6 text-slate-600">{product.description}</p>

          {/* Stock */}
          {product.stock > 0 ? (
            <p className="mb-4 text-sm text-green-600">
              ✓ In stock ({product.stock} available)
            </p>
          ) : (
            <p className="mb-4 text-sm text-red-600">✗ Out of stock</p>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="mb-2 block text-sm font-medium">Quantity</label>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </Button>
              <span className="w-12 text-center">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setQuantity(Math.min(product.stock, quantity + 1))
                }
                disabled={quantity >= product.stock}
              >
                +
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="mb-6 flex gap-4">
            <Button
              size="lg"
              className="flex-1"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleWishlist}
            >
              <Heart
                className={`h-5 w-5 ${
                  inWishlist ? 'fill-red-500 text-red-500' : ''
                }`}
              />
            </Button>
          </div>

          {/* Features */}
          <div className="space-y-4 border-t border-slate-200 pt-6">
            <div className="flex items-start gap-3">
              <Truck className="h-5 w-5 text-slate-600" />
              <div>
                <p className="font-medium">Free Shipping</p>
                <p className="text-sm text-slate-600">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-slate-600" />
              <div>
                <p className="font-medium">Secure Payment</p>
                <p className="text-sm text-slate-600">100% secure transactions</p>
              </div>
            </div>
          </div>

          {/* Product Info */}
          {product.sku && (
            <div className="mt-6 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <p>SKU: {product.sku}</p>
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <h2 className="mb-6 text-2xl font-bold">Customer Reviews</h2>
        
        {product.reviews.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-slate-600">No reviews yet. Be the first to review!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {product.reviews.map((review: any) => (
              <Card key={review.id}>
                <CardContent className="pt-6">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{review.user.name}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-slate-600">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  {review.title && (
                    <p className="mb-2 font-medium">{review.title}</p>
                  )}
                  <p className="text-slate-600">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
