# Deployment Guide

## Prerequisites

Before deploying, ensure you have:
- A GitHub repository with your code
- A Vercel account (recommended) or other hosting platform
- A PostgreSQL database (Supabase, Neon, or Railway)
- Stripe account for payments
- All required API keys

## Option 1: Deploy to Vercel (Recommended)

### Step 1: Prepare Your Repository

\`\`\`bash
# Ensure all changes are committed
git add .
git commit -m "Ready for deployment"
git push origin main
\`\`\`

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: \`npm run build\`
   - Output Directory: .next

### Step 3: Set Environment Variables

Add these in Vercel dashboard under Settings → Environment Variables:

\`\`\`env
# Database
DATABASE_URL=postgresql://...

# NextAuth
NEXTAUTH_URL=https://your-domain.vercel.app
NEXTAUTH_SECRET=your-secret-here

# Google OAuth (if using)
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Cloudinary (optional)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Resend (optional)
RESEND_API_KEY=...
EMAIL_FROM=noreply@yourdomain.com

# App
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
\`\`\`

### Step 4: Deploy

Click "Deploy" and wait for build to complete.

### Step 5: Set Up Database

\`\`\`bash
# After deployment, run migrations
npx prisma db push

# Seed the database
npx prisma db seed
\`\`\`

## Option 2: Deploy to Railway

### Step 1: Set Up Database

1. Create new project on Railway
2. Add PostgreSQL service
3. Copy DATABASE_URL

### Step 2: Deploy Application

1. Click "New" → "GitHub Repo"
2. Select your repository
3. Add environment variables
4. Deploy

## Option 3: Deploy with Docker

### Dockerfile

\`\`\`dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npx prisma generate
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
\`\`\`

### docker-compose.yml

\`\`\`yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://...
      - NEXTAUTH_URL=http://localhost:3000
      - NEXTAUTH_SECRET=...
    depends_on:
      - db
  
  db:
    image: postgres:15
    environment:
      POSTGRES_PASSWORD: password
      POSTGRES_DB: ecommerce
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
\`\`\`

## Database Setup

### Option 1: Supabase (Recommended)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Copy connection string (Settings → Database)
4. Use in DATABASE_URL

### Option 2: Neon

1. Create account at [neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string
4. Use in DATABASE_URL

### Option 3: Railway

1. Create account at [railway.app](https://railway.app)
2. Add PostgreSQL service
3. Copy connection string
4. Use in DATABASE_URL

## Post-Deployment Checklist

### Essential Steps

- [ ] Verify database connection
- [ ] Run database migrations
- [ ] Seed initial data
- [ ] Test authentication flow
- [ ] Test payment integration (use Stripe test mode first)
- [ ] Check all environment variables
- [ ] Test on mobile devices
- [ ] Set up custom domain (optional)
- [ ] Configure SSL certificate
- [ ] Test email functionality

### Security

- [ ] Enable HTTPS only
- [ ] Set secure NextAuth secret
- [ ] Use production Stripe keys
- [ ] Enable CORS if needed
- [ ] Set up rate limiting
- [ ] Configure CSP headers
- [ ] Enable security headers

### Monitoring

- [ ] Set up error tracking (Sentry)
- [ ] Configure logging
- [ ] Set up uptime monitoring
- [ ] Enable analytics (Google Analytics, Plausible)
- [ ] Monitor database performance
- [ ] Set up alerts

## Stripe Webhook Setup

### 1. Create Webhook Endpoint

In Stripe Dashboard:
1. Go to Developers → Webhooks
2. Add endpoint: \`https://your-domain.com/api/webhooks/stripe\`
3. Select events to listen to:
   - \`payment_intent.succeeded\`
   - \`payment_intent.failed\`
   - \`checkout.session.completed\`

### 2. Add Webhook Secret

Copy the webhook signing secret and add to environment variables:
\`\`\`env
STRIPE_WEBHOOK_SECRET=whsec_...
\`\`\`

### 3. Create Webhook Handler

Already included in the project at:
\`app/api/webhooks/stripe/route.ts\`

## Custom Domain Setup

### Vercel

1. Go to Settings → Domains
2. Add your domain
3. Configure DNS records
4. Wait for SSL certificate

### DNS Configuration

Add these records to your DNS:

\`\`\`
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
\`\`\`

## Environment-Specific Configurations

### Development
\`\`\`env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
# Use Stripe test keys
\`\`\`

### Staging
\`\`\`env
NEXT_PUBLIC_APP_URL=https://staging.yourdomain.com
NEXTAUTH_URL=https://staging.yourdomain.com
# Use Stripe test keys
\`\`\`

### Production
\`\`\`env
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXTAUTH_URL=https://yourdomain.com
# Use Stripe live keys
\`\`\`

## Troubleshooting

### Build Errors

\`\`\`bash
# Clear cache and rebuild
rm -rf .next
rm -rf node_modules
npm install
npm run build
\`\`\`

### Database Connection Issues

- Verify DATABASE_URL format
- Check database is accessible from deployment platform
- Ensure IP is whitelisted (if applicable)
- Test connection locally first

### Authentication Not Working

- Check NEXTAUTH_URL matches deployment URL
- Verify NEXTAUTH_SECRET is set
- Clear browser cookies
- Check OAuth callback URLs

### Stripe Payments Failing

- Verify webhook endpoint is correct
- Check webhook signing secret
- Test with Stripe CLI locally first
- Monitor Stripe Dashboard for errors

## Performance Optimization

### Enable Caching

\`\`\`typescript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}
\`\`\`

### Configure CDN

In Vercel, CDN is automatic. For other platforms:
- Use Cloudflare
- Configure edge caching
- Enable Brotli compression

## Backup Strategy

### Database Backups

- Supabase: Automatic daily backups
- Neon: Automatic backups included
- Railway: Configure backup schedule

### Manual Backup

\`\`\`bash
# Export database
pg_dump $DATABASE_URL > backup.sql

# Import database
psql $DATABASE_URL < backup.sql
\`\`\`

## Scaling Considerations

### Horizontal Scaling
- Vercel automatically scales
- Add database connection pooling (PgBouncer)
- Use Redis for caching (optional)

### Database Scaling
- Enable connection pooling
- Add read replicas
- Optimize queries with indexes

## Maintenance

### Regular Tasks

- [ ] Monitor error logs weekly
- [ ] Review database performance
- [ ] Update dependencies monthly
- [ ] Test backup restoration quarterly
- [ ] Review security headers
- [ ] Check for package vulnerabilities

### Security Updates

\`\`\`bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix

# Update dependencies
npm update
\`\`\`

## Rollback Procedure

### Vercel
1. Go to Deployments
2. Find previous working deployment
3. Click "Promote to Production"

### Manual Rollback
\`\`\`bash
git revert HEAD
git push origin main
\`\`\`

## Support Resources

- [Vercel Support](https://vercel.com/support)
- [Supabase Support](https://supabase.com/support)
- [Stripe Support](https://support.stripe.com)
- [Next.js Discussions](https://github.com/vercel/next.js/discussions)
