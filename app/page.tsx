import Link from 'next/link'
import { ArrowRight, ShoppingBag, Shield, Truck, CreditCard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductGrid } from '@/components/product/product-grid'
import { getFeaturedProducts } from '@/lib/data/mock-data'

export default function Home() {
  const featuredProducts = getFeaturedProducts()

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">
              Welcome to ModernShop
            </h1>
            <p className="mt-6 text-lg text-slate-300 md:text-xl">
              Discover amazing products at unbeatable prices. Shop the latest trends
              and enjoy fast, free shipping on orders over $50.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/products">
                <Button size="lg" variant="outline" className="bg-white text-slate-900 hover:bg-slate-100">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-slate-200 bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start space-x-4">
              <div className="rounded-lg bg-slate-100 p-3">
                <Truck className="h-6 w-6 text-slate-900" />
              </div>
              <div>
                <h3 className="font-semibold">Free Shipping</h3>
                <p className="text-sm text-slate-600">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="rounded-lg bg-slate-100 p-3">
                <Shield className="h-6 w-6 text-slate-900" />
              </div>
              <div>
                <h3 className="font-semibold">Secure Payment</h3>
                <p className="text-sm text-slate-600">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="rounded-lg bg-slate-100 p-3">
                <CreditCard className="h-6 w-6 text-slate-900" />
              </div>
              <div>
                <h3 className="font-semibold">Easy Returns</h3>
                <p className="text-sm text-slate-600">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="rounded-lg bg-slate-100 p-3">
                <ShoppingBag className="h-6 w-6 text-slate-900" />
              </div>
              <div>
                <h3 className="font-semibold">Quality Products</h3>
                <p className="text-sm text-slate-600">Curated selection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">Featured Products</h2>
              <p className="mt-2 text-slate-600">Check out our handpicked selection</p>
            </div>
            <Link href="/products">
              <Button variant="outline">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Start Shopping Today</h2>
          <p className="mt-4 text-slate-600">
            Join thousands of happy customers and discover amazing deals
          </p>
          <div className="mt-8">
            <Link href="/products">
              <Button size="lg">
                Browse Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
