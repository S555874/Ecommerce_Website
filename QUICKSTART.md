# Quick Start Guide

Get your ecommerce store running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (or use free options below)

## Step 1: Install Dependencies (30 seconds)

\`\`\`bash
cd Ecommerce_website
npm install
\`\`\`

## Step 2: Set Up Free Database (2 minutes)

### Option A: Supabase (Recommended)

1. Go to [supabase.com](https://supabase.com)
2. Create free account
3. Create new project
4. Copy connection string from Settings → Database

### Option B: Neon

1. Go to [neon.tech](https://neon.tech)
2. Create free account
3. Copy connection string

## Step 3: Configure Environment (1 minute)

Create \`.env.local\` file:

\`\`\`env
# Paste your database URL here
DATABASE_URL="postgresql://..."

# Generate secret (run: openssl rand -base64 32)
NEXTAUTH_SECRET="paste-secret-here"

# Local development URL
NEXTAUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
\`\`\`

## Step 4: Set Up Database (1 minute)

\`\`\`bash
npm run prisma:push
npm run prisma:seed
\`\`\`

## Step 5: Start Development Server (30 seconds)

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) 🎉

## Test Accounts

**Admin:**
- Email: admin@example.com
- Password: admin123

**User:**
- Email: user@example.com
- Password: user123

## Next Steps

### Add Payment (Optional)

1. Create free Stripe account at [stripe.com](https://stripe.com)
2. Get test API keys from Developers → API keys
3. Add to \`.env.local\`:

\`\`\`env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
\`\`\`

### Add Google Login (Optional)

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create OAuth 2.0 credentials
3. Add to \`.env.local\`:

\`\`\`env
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"
\`\`\`

## Features to Explore

✅ Browse products at [/products](http://localhost:3000/products)
✅ Add items to cart
✅ Create account and sign in
✅ Place test order
✅ Access admin panel at [/admin](http://localhost:3000/admin) (use admin account)
✅ Manage products, orders, and users

## Common Issues

### Database Connection Error
- Verify DATABASE_URL is correct
- Check database is running
- Ensure IP is whitelisted (cloud databases)

### Build Error
\`\`\`bash
rm -rf .next node_modules
npm install
npm run dev
\`\`\`

### Port Already in Use
\`\`\`bash
# Use different port
PORT=3001 npm run dev
\`\`\`

## Project Structure Overview

\`\`\`
/app
  /admin          → Admin dashboard
  /api            → API routes
  /products       → Product pages
  /cart           → Shopping cart
  /checkout       → Checkout flow
  
/components
  /ui             → Reusable components
  /product        → Product components
  /layout         → Header, Footer
  
/lib
  /auth           → Authentication
  /db             → Database
  /store          → State management
  
/prisma
  schema.prisma   → Database schema
  seed.ts         → Sample data
\`\`\`

## Customization Quick Tips

### Change Site Name
Edit \`components/layout/header.tsx\` and \`app/layout.tsx\`

### Change Colors
Edit \`tailwind.config.js\` and \`app/globals.css\`

### Add New Product Category
1. Go to admin panel
2. Navigate to Categories
3. Click "Add Category"

### Add New Product
1. Go to admin panel
2. Navigate to Products
3. Click "Add Product"

## Need Help?

- 📖 Full documentation: See [README.md](./README.md)
- 🛠️ Development guide: See [DEVELOPMENT.md](./DEVELOPMENT.md)
- 🚀 Deployment guide: See [DEPLOYMENT.md](./DEPLOYMENT.md)
- 💬 Open an issue on GitHub

## Deploy to Production

### Quick Deploy to Vercel (5 minutes)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import repository
4. Add environment variables
5. Deploy!

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

---

**Congratulations!** 🎉 You now have a fully functional ecommerce store!
