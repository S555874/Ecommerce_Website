import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'John Doe',
      password: userPassword,
      role: 'USER',
    },
  })

  // Create categories
  const electronics = await prisma.category.upsert({
    where: { slug: 'electronics' },
    update: {},
    create: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Electronic devices and accessories',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    },
  })

  const clothing = await prisma.category.upsert({
    where: { slug: 'clothing' },
    update: {},
    create: {
      name: 'Clothing',
      slug: 'clothing',
      description: 'Fashion and apparel',
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400',
    },
  })

  const books = await prisma.category.upsert({
    where: { slug: 'books' },
    update: {},
    create: {
      name: 'Books',
      slug: 'books',
      description: 'Books and publications',
      image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400',
    },
  })

  const home = await prisma.category.upsert({
    where: { slug: 'home-garden' },
    update: {},
    create: {
      name: 'Home & Garden',
      slug: 'home-garden',
      description: 'Home decor and garden items',
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400',
    },
  })

  // Create products
  const products = [
    {
      name: 'Wireless Headphones',
      slug: 'wireless-headphones',
      description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Enjoy crystal-clear sound quality and comfortable fit for all-day wear.',
      price: 299.99,
      comparePrice: 399.99,
      stock: 50,
      categoryId: electronics.id,
      featured: true,
      sku: 'WH-001',
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800',
      ],
    },
    {
      name: 'Smart Watch Pro',
      slug: 'smart-watch-pro',
      description: 'Advanced smartwatch with health tracking, GPS, and 7-day battery life. Track your fitness goals and stay connected.',
      price: 399.99,
      comparePrice: 499.99,
      stock: 35,
      categoryId: electronics.id,
      featured: true,
      sku: 'SW-002',
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
        'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800',
      ],
    },
    {
      name: 'Laptop Backpack',
      slug: 'laptop-backpack',
      description: 'Durable water-resistant backpack with dedicated laptop compartment. Perfect for work and travel.',
      price: 79.99,
      stock: 100,
      categoryId: electronics.id,
      sku: 'BP-003',
      images: [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      ],
    },
    {
      name: 'Classic Cotton T-Shirt',
      slug: 'classic-cotton-tshirt',
      description: '100% organic cotton t-shirt. Comfortable, breathable, and available in multiple colors.',
      price: 29.99,
      stock: 200,
      categoryId: clothing.id,
      featured: true,
      sku: 'TS-004',
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      ],
    },
    {
      name: 'Denim Jacket',
      slug: 'denim-jacket',
      description: 'Timeless denim jacket with a modern fit. A wardrobe essential for any season.',
      price: 89.99,
      comparePrice: 120.00,
      stock: 75,
      categoryId: clothing.id,
      sku: 'DJ-005',
      images: [
        'https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=800',
      ],
    },
    {
      name: 'The Art of Programming',
      slug: 'art-of-programming',
      description: 'Comprehensive guide to software development and computer science fundamentals.',
      price: 49.99,
      stock: 150,
      categoryId: books.id,
      sku: 'BK-006',
      images: [
        'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800',
      ],
    },
    {
      name: 'Modern Web Development',
      slug: 'modern-web-dev',
      description: 'Learn the latest web technologies including React, Next.js, and TypeScript.',
      price: 59.99,
      stock: 120,
      categoryId: books.id,
      featured: true,
      sku: 'BK-007',
      images: [
        'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800',
      ],
    },
    {
      name: 'Ceramic Plant Pot Set',
      slug: 'ceramic-plant-pot-set',
      description: 'Set of 3 handcrafted ceramic plant pots. Perfect for indoor plants and succulents.',
      price: 39.99,
      stock: 80,
      categoryId: home.id,
      sku: 'HP-008',
      images: [
        'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800',
      ],
    },
    {
      name: 'LED Desk Lamp',
      slug: 'led-desk-lamp',
      description: 'Adjustable LED desk lamp with USB charging port. Energy-efficient and eye-friendly.',
      price: 45.99,
      stock: 90,
      categoryId: home.id,
      sku: 'HP-009',
      images: [
        'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
      ],
    },
    {
      name: 'Yoga Mat Premium',
      slug: 'yoga-mat-premium',
      description: 'Extra thick yoga mat with carrying strap. Non-slip surface for all types of yoga.',
      price: 34.99,
      stock: 110,
      categoryId: home.id,
      sku: 'HP-010',
      images: [
        'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800',
      ],
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    })
  }

  // Create some reviews
  const headphones = await prisma.product.findUnique({ where: { slug: 'wireless-headphones' } })
  const smartWatch = await prisma.product.findUnique({ where: { slug: 'smart-watch-pro' } })

  if (headphones) {
    await prisma.review.upsert({
      where: { 
        productId_userId: {
          productId: headphones.id,
          userId: user.id,
        }
      },
      update: {},
      create: {
        productId: headphones.id,
        userId: user.id,
        rating: 5,
        title: 'Excellent sound quality!',
        comment: 'These headphones are amazing! The noise cancellation works perfectly and the battery life is even better than advertised.',
        verified: true,
      },
    })
  }

  if (smartWatch) {
    await prisma.review.upsert({
      where: { 
        productId_userId: {
          productId: smartWatch.id,
          userId: user.id,
        }
      },
      update: {},
      create: {
        productId: smartWatch.id,
        userId: user.id,
        rating: 4,
        title: 'Great smartwatch',
        comment: 'Very happy with this purchase. Tracks everything I need and the battery does last a week!',
        verified: true,
      },
    })
  }

  console.log('✅ Seed completed successfully!')
  console.log('\nTest accounts:')
  console.log('Admin: admin@example.com / admin123')
  console.log('User: user@example.com / user123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
