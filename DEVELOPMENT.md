# Development Guide

## Quick Start

1. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Set up environment variables:**
   Copy \`.env.example\` to \`.env.local\` and fill in your values.

3. **Set up the database:**
   \`\`\`bash
   npm run prisma:push
   npm run prisma:seed
   \`\`\`

4. **Start development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

## Project Structure

### App Directory (\`/app\`)
- Uses Next.js 14 App Router
- Server components by default
- Client components marked with 'use client'

### Key Directories:
- \`/app/api\`: API routes
- \`/app/(auth)\`: Authentication pages
- \`/app/admin\`: Admin panel
- \`/components\`: Reusable React components
- \`/lib\`: Utilities, helpers, stores
- \`/prisma\`: Database schema and migrations

## Database Management

### Prisma Commands

\`\`\`bash
# Generate Prisma Client
npm run prisma:generate

# Push schema changes to database
npm run prisma:push

# Open Prisma Studio (GUI for database)
npm run prisma:studio

# Seed database with sample data
npm run prisma:seed

# Reset database (⚠️ WARNING: Deletes all data)
npx prisma migrate reset
\`\`\`

### Making Schema Changes

1. Edit \`prisma/schema.prisma\`
2. Run \`npm run prisma:push\`
3. Run \`npm run prisma:generate\`
4. Restart dev server

## Authentication

### NextAuth.js Setup

The app uses NextAuth.js for authentication with:
- Email/Password (credentials provider)
- Google OAuth (optional)

### Adding New OAuth Providers

1. Add provider in \`lib/auth/auth-options.ts\`
2. Add environment variables
3. Configure in provider's dashboard

## State Management

### Zustand Stores

Located in \`/lib/store\`:

- **Cart Store** (\`cart.ts\`): Shopping cart state
- **Wishlist Store** (\`wishlist.ts\`): Wishlist state

Both persist to localStorage.

### Creating New Stores

\`\`\`typescript
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface MyStore {
  // state
  // actions
}

export const useMyStore = create<MyStore>()(
  persist(
    (set, get) => ({
      // implementation
    }),
    { name: 'my-storage' }
  )
)
\`\`\`

## API Routes

### Structure
- \`/app/api/[route]/route.ts\`
- Export named functions: GET, POST, PUT, DELETE, PATCH

### Example API Route

\`\`\`typescript
import { NextRequest, NextResponse } from 'next/server'
import { requireAuth } from '@/lib/auth/session'

export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth()
    const body = await request.json()
    
    // Your logic here
    
    return NextResponse.json({ data })
  } catch (error) {
    return NextResponse.json(
      { error: 'Something went wrong' },
      { status: 500 }
    )
  }
}
\`\`\`

## Form Validation

### Using Zod

1. Define schema in \`lib/validations/index.ts\`
2. Use with React Hook Form

\`\`\`typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { mySchema } from '@/lib/validations'

const { register, handleSubmit } = useForm({
  resolver: zodResolver(mySchema)
})
\`\`\`

## Styling

### Tailwind CSS

- Utility-first CSS framework
- Configure in \`tailwind.config.js\`
- Custom styles in \`app/globals.css\`

### UI Components

Reusable components in \`/components/ui\`:
- Button, Input, Card, Badge, etc.
- Built with Tailwind
- Variants using class-variance-authority

## Image Optimization

### Next.js Image Component

\`\`\`tsx
import Image from 'next/image'

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={500}
  height={300}
  priority // for above-the-fold images
/>
\`\`\`

### Cloudinary Integration (Optional)

1. Set up Cloudinary account
2. Add credentials to \`.env.local\`
3. Use Cloudinary URLs in \`next.config.js\`

## Error Handling

### Try-Catch Patterns

\`\`\`typescript
try {
  // risky operation
} catch (error: any) {
  console.error('Error:', error)
  if (error.message === 'Unauthorized') {
    // handle auth error
  }
  // return error response
}
\`\`\`

### Toast Notifications

\`\`\`typescript
import toast from 'react-hot-toast'

toast.success('Success message')
toast.error('Error message')
toast.loading('Loading...')
\`\`\`

## Testing

### Manual Testing Checklist

- [ ] User registration and login
- [ ] Product browsing and filtering
- [ ] Add to cart functionality
- [ ] Checkout process
- [ ] Order creation
- [ ] Admin panel access
- [ ] Responsive design on mobile

## Performance Optimization

### Best Practices

1. **Use Server Components** when possible
2. **Lazy load** heavy components
3. **Optimize images** with Next.js Image
4. **Minimize client-side JavaScript**
5. **Use React.memo** for expensive components
6. **Implement pagination** for large lists

## Deployment Checklist

- [ ] Set all environment variables
- [ ] Test build locally (\`npm run build\`)
- [ ] Set up production database
- [ ] Configure domain and SSL
- [ ] Set up error tracking (Sentry)
- [ ] Configure CORS if needed
- [ ] Test payment flow
- [ ] Set up monitoring
- [ ] Configure email service
- [ ] Test on multiple devices

## Common Issues

### Database Connection Errors
- Check DATABASE_URL format
- Ensure database is running
- Verify network access

### Authentication Issues
- Check NEXTAUTH_SECRET is set
- Verify NEXTAUTH_URL matches your domain
- Clear browser cookies

### Build Errors
- Delete \`.next\` folder
- Clear node_modules and reinstall
- Check for TypeScript errors

## Useful Commands

\`\`\`bash
# Check for TypeScript errors
npx tsc --noEmit

# Format code with Prettier
npx prettier --write .

# Lint code
npm run lint

# Analyze bundle size
npx @next/bundle-analyzer

# Check for outdated packages
npm outdated
\`\`\`

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Stripe Docs](https://stripe.com/docs)
- [Zustand Docs](https://zustand-demo.pmnd.rs)
