import { notFound } from 'next/navigation'
import { getProductBySlug, getCategoryById } from '@/lib/data/mock-data'
import ProductDetailClient from '@/components/product/product-detail-client'

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const product = getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  const category = getCategoryById(product.categoryId)

  const productForClient = {
    ...product,
    category: {
      name: category?.name || 'Uncategorized',
      slug: category?.slug || 'uncategorized',
    },
    reviews: [],
    avgRating: 4.5,
    reviewCount: 0,
  }

  return <ProductDetailClient product={productForClient} />
}
