// Mock data for development - replaces database queries until PostgreSQL is configured

export interface MockProduct {
  id: string
  name: string
  slug: string
  description: string
  price: number
  comparePrice: number | null
  images: string[]
  stock: number
  categoryId: string
  featured: boolean
  isActive: boolean
  sku: string
  createdAt: Date
}

export interface MockCategory {
  id: string
  name: string
  slug: string
  description: string
  image: string | null
}

export const categories: MockCategory[] = [
  {
    id: 'cat-1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest gadgets and electronics',
    image: null,
  },
  {
    id: 'cat-2',
    name: 'Clothing',
    slug: 'clothing',
    description: 'Fashion and apparel',
    image: null,
  },
  {
    id: 'cat-3',
    name: 'Books',
    slug: 'books',
    description: 'Best-selling books',
    image: null,
  },
  {
    id: 'cat-4',
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Home improvement and garden supplies',
    image: null,
  },
]

export const products: MockProduct[] = [
  {
    id: 'prod-1',
    name: 'Wireless Bluetooth Headphones',
    slug: 'wireless-bluetooth-headphones',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and ultra-comfortable over-ear design. Features high-resolution audio drivers for immersive sound quality. Perfect for commuting, working, or relaxing.',
    price: 79.99,
    comparePrice: 129.99,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop'],
    stock: 45,
    categoryId: 'cat-1',
    featured: true,
    isActive: true,
    sku: 'WBH-001',
    createdAt: new Date('2024-12-01'),
  },
  {
    id: 'prod-2',
    name: 'Smart Watch Pro',
    slug: 'smart-watch-pro',
    description: 'Advanced smartwatch with health monitoring, GPS tracking, and a stunning AMOLED display. Water-resistant to 50m, with 7-day battery life. Tracks heart rate, blood oxygen, sleep, and over 100 workout types.',
    price: 199.99,
    comparePrice: 249.99,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop'],
    stock: 28,
    categoryId: 'cat-1',
    featured: true,
    isActive: true,
    sku: 'SWP-002',
    createdAt: new Date('2024-12-15'),
  },
  {
    id: 'prod-3',
    name: 'Classic Leather Jacket',
    slug: 'classic-leather-jacket',
    description: 'Timeless genuine leather jacket with a modern slim fit. Features premium stitching, multiple pockets, and a soft quilted lining for warmth. A wardrobe essential that pairs perfectly with any outfit.',
    price: 149.99,
    comparePrice: 199.99,
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop'],
    stock: 15,
    categoryId: 'cat-2',
    featured: true,
    isActive: true,
    sku: 'CLJ-003',
    createdAt: new Date('2024-11-20'),
  },
  {
    id: 'prod-4',
    name: 'Running Sneakers Ultra',
    slug: 'running-sneakers-ultra',
    description: 'Lightweight running shoes with responsive cushioning and breathable mesh upper. Engineered for comfort during long runs with advanced arch support and a durable rubber outsole for excellent traction.',
    price: 89.99,
    comparePrice: null,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop'],
    stock: 60,
    categoryId: 'cat-2',
    featured: true,
    isActive: true,
    sku: 'RSU-004',
    createdAt: new Date('2024-12-10'),
  },
  {
    id: 'prod-5',
    name: 'Modern Desk Lamp',
    slug: 'modern-desk-lamp',
    description: 'Sleek LED desk lamp with adjustable brightness and color temperature. Features a minimalist design, USB charging port, and touch controls. Energy-efficient with eye-care technology to reduce strain.',
    price: 45.99,
    comparePrice: 59.99,
    images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop'],
    stock: 35,
    categoryId: 'cat-4',
    featured: false,
    isActive: true,
    sku: 'MDL-005',
    createdAt: new Date('2024-11-25'),
  },
  {
    id: 'prod-6',
    name: 'The Art of Programming',
    slug: 'the-art-of-programming',
    description: 'A comprehensive guide to software development best practices. Covers algorithms, design patterns, testing strategies, and clean code principles. Includes real-world examples and exercises for hands-on learning.',
    price: 34.99,
    comparePrice: null,
    images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&h=600&fit=crop'],
    stock: 100,
    categoryId: 'cat-3',
    featured: false,
    isActive: true,
    sku: 'AOP-006',
    createdAt: new Date('2024-12-05'),
  },
  {
    id: 'prod-7',
    name: 'Portable Bluetooth Speaker',
    slug: 'portable-bluetooth-speaker',
    description: 'Compact waterproof Bluetooth speaker with 360-degree sound. Features 20-hour battery life, built-in microphone for calls, and durable rubberized exterior. Perfect for outdoor adventures and pool parties.',
    price: 59.99,
    comparePrice: 79.99,
    images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&h=600&fit=crop'],
    stock: 40,
    categoryId: 'cat-1',
    featured: true,
    isActive: true,
    sku: 'PBS-007',
    createdAt: new Date('2024-12-20'),
  },
  {
    id: 'prod-8',
    name: 'Organic Cotton T-Shirt',
    slug: 'organic-cotton-tshirt',
    description: 'Super soft organic cotton t-shirt with a relaxed fit. Made from 100% certified organic cotton, ethically sourced and sustainably manufactured. Available in multiple colors. Pre-shrunk for a consistent fit.',
    price: 29.99,
    comparePrice: null,
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop'],
    stock: 80,
    categoryId: 'cat-2',
    featured: false,
    isActive: true,
    sku: 'OCT-008',
    createdAt: new Date('2024-11-15'),
  },
  {
    id: 'prod-9',
    name: 'Ceramic Plant Pot Set',
    slug: 'ceramic-plant-pot-set',
    description: 'Set of 3 handcrafted ceramic plant pots in varying sizes. Features drainage holes and matching saucers. Modern matte finish complements any home decor style. Ideal for succulents, herbs, and small plants.',
    price: 39.99,
    comparePrice: 54.99,
    images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop'],
    stock: 25,
    categoryId: 'cat-4',
    featured: false,
    isActive: true,
    sku: 'CPP-009',
    createdAt: new Date('2024-12-08'),
  },
  {
    id: 'prod-10',
    name: 'Wireless Charging Pad',
    slug: 'wireless-charging-pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Features LED indicator, anti-slip surface, and foreign object detection for safety. Slim profile fits anywhere on your desk or nightstand.',
    price: 24.99,
    comparePrice: 34.99,
    images: ['https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=600&fit=crop'],
    stock: 55,
    categoryId: 'cat-1',
    featured: true,
    isActive: true,
    sku: 'WCP-010',
    createdAt: new Date('2024-12-18'),
  },
]

// Helper functions
export function getFeaturedProducts() {
  return products.filter(p => p.featured && p.isActive).slice(0, 8)
}

export function getAllProducts() {
  return products.filter(p => p.isActive)
}

export function getProductBySlug(slug: string) {
  return products.find(p => p.slug === slug && p.isActive) || null
}

export function getProductsByCategory(categorySlug: string) {
  const category = categories.find(c => c.slug === categorySlug)
  if (!category) return []
  return products.filter(p => p.categoryId === category.id && p.isActive)
}

export function getAllCategories() {
  return categories
}

export function getCategoryById(id: string) {
  return categories.find(c => c.id === id) || null
}
