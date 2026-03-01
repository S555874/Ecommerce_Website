import { ProductGrid } from '@/components/product/product-grid'
import { Button } from '@/components/ui/button'
import { getAllProducts, getAllCategories } from '@/lib/data/mock-data'

export default function ProductsPage() {
  const products = getAllProducts()
  const categories = getAllCategories()

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">All Products</h1>
        <p className="mt-2 text-slate-600">Discover our complete collection</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-20 space-y-6">
            <div>
              <h3 className="mb-4 font-semibold">Categories</h3>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-start">
                  All Products
                </Button>
                {categories.map((category) => (
                  <Button key={category.id} variant="ghost" className="w-full justify-start">
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Price Range</h3>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-start">Under $50</Button>
                <Button variant="ghost" className="w-full justify-start">$50 - $100</Button>
                <Button variant="ghost" className="w-full justify-start">$100 - $200</Button>
                <Button variant="ghost" className="w-full justify-start">Over $200</Button>
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Availability</h3>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2 rounded" />
                  <span className="text-sm">In Stock</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2 rounded" />
                  <span className="text-sm">On Sale</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="lg:col-span-3">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-slate-600">Showing {products.length} products</p>
            <select className="rounded-md border border-slate-300 px-4 py-2 text-sm">
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Name: A-Z</option>
            </select>
          </div>
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  )
}
