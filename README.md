# Modern Ecommerce Platform

A full-stack, production-ready ecommerce web application built with Next.js 14, React 18, TypeScript, Prisma, PostgreSQL, and Stripe.

## 🚀 Features

### Customer Features
- ✅ User authentication (Email/Password + Google OAuth)
- ✅ Product browsing with categories and search
- ✅ Product detail pages with image galleries
- ✅ Shopping cart with persistent storage
- ✅ Wishlist functionality
- ✅ Checkout process with address management
- ✅ Stripe payment integration
- ✅ Order history and tracking
- ✅ Product reviews and ratings
- ✅ Responsive design (mobile, tablet, desktop)

### Admin Features
- ✅ Admin dashboard with analytics
- ✅ Product management (CRUD operations)
- ✅ Category management
- ✅ Order management
- ✅ User management
- ✅ Sales reports

### Technical Features
- ✅ Server-side rendering (SSR) with Next.js 14 App Router
- ✅ Type-safe database queries with Prisma ORM
- ✅ Authentication with NextAuth.js
- ✅ State management with Zustand
- ✅ Form validation with Zod
- ✅ Image optimization with Next.js Image
- ✅ Toast notifications
- ✅ Loading states and error handling
- ✅ SEO optimized

## 📁 Project Structure

\`\`\`
/
├── app/                      # Next.js 14 App Router
│   ├── (auth)/              # Auth pages (signin, signup)
│   ├── admin/               # Admin dashboard
│   ├── api/                 # API routes
│   ├── cart/                # Cart page
│   ├── checkout/            # Checkout flow
│   ├── products/            # Product pages
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── layout/              # Header, Footer
│   ├── product/             # Product components
│   └── ui/                  # Reusable UI components
├── lib/
│   ├── auth/                # Authentication utilities
│   ├── db/                  # Database connection
│   ├── store/               # Zustand stores
│   ├── validations/         # Zod schemas
│   └── utils.ts             # Utility functions
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── seed.ts              # Seed data
├── public/                  # Static assets
└── types/                   # TypeScript types
\`\`\`

## 🛠️ Technology Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Form Handling:** React Hook Form
- **Validation:** Zod
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

### Backend
- **Runtime:** Node.js
- **Framework:** Next.js API Routes
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** NextAuth.js
- **Payment:** Stripe
- **Email:** Resend

### DevOps
- **Language:** TypeScript
- **Package Manager:** npm/yarn/pnpm
- **Version Control:** Git
- **Deployment:** Vercel (recommended)
- **Database Hosting:** Supabase/Neon/Railway

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- Stripe account (for payments)
- Google OAuth credentials (optional)

### Installation

1. **Clone the repository**

\`\`\`bash
cd Ecommerce_website
\`\`\`

2. **Install dependencies**

\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

3. **Set up environment variables**

Create a \`.env.local\` file in the root directory:

\`\`\`env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# Google OAuth (Optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Cloudinary (Optional - for image uploads)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Resend (Optional - for emails)
RESEND_API_KEY="re_..."
EMAIL_FROM="noreply@yourdomain.com"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
\`\`\`

4. **Set up the database**

\`\`\`bash
# Generate Prisma Client
npm run prisma:generate

# Push schema to database
npm run prisma:push

# Seed the database with sample data
npm run prisma:seed
\`\`\`

5. **Run the development server**

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Environment Variables

See \`.env.example\` for all required environment variables.

### Required Variables

- \`DATABASE_URL\`: PostgreSQL connection string
- \`NEXTAUTH_URL\`: Your app URL
- \`NEXTAUTH_SECRET\`: Secret for NextAuth (generate with: \`openssl rand -base64 32\`)

### Optional Variables

- \`GOOGLE_CLIENT_ID\` & \`GOOGLE_CLIENT_SECRET\`: For Google OAuth
- \`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY\` & \`STRIPE_SECRET_KEY\`: For Stripe payments
- Cloudinary credentials for image uploads
- Resend API key for emails

## 🗄️ Database Schema

The application uses the following main models:

- **User**: User accounts with authentication
- **Product**: Product catalog with categories
- **Category**: Product categories
- **Cart**: Shopping carts
- **Order**: Customer orders
- **Review**: Product reviews
- **Address**: Shipping addresses

See \`prisma/schema.prisma\` for the complete schema.

## 🧪 Test Accounts

After running the seed script, you can use these accounts:

**Admin Account:**
- Email: admin@example.com
- Password: admin123

**User Account:**
- Email: user@example.com
- Password: user123

## 📦 Scripts

- \`npm run dev\`: Start development server
- \`npm run build\`: Build for production
- \`npm run start\`: Start production server
- \`npm run lint\`: Run ESLint
- \`npm run prisma:generate\`: Generate Prisma Client
- \`npm run prisma:push\`: Push schema to database
- \`npm run prisma:studio\`: Open Prisma Studio
- \`npm run prisma:seed\`: Seed database

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Database Setup

Recommended options:
- **Supabase**: Free PostgreSQL with good DX
- **Neon**: Serverless PostgreSQL
- **Railway**: Easy deployment with PostgreSQL

## 🔒 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Protected API routes
- ✅ Input validation with Zod
- ✅ XSS prevention
- ✅ CSRF protection
- ✅ SQL injection prevention (via Prisma)
- ✅ Secure payment processing (Stripe)

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

## 🎨 Customization

### Styling

The app uses Tailwind CSS. Customize colors and styles in:
- \`tailwind.config.js\`: Main Tailwind configuration
- \`app/globals.css\`: Global styles and CSS variables

### Branding

Update branding in:
- \`components/layout/header.tsx\`: Logo and site name
- \`components/layout/footer.tsx\`: Footer content
- \`app/layout.tsx\`: Metadata (title, description)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 💡 Features Roadmap

Future enhancements:
- [ ] Multi-currency support
- [ ] Advanced search with filters
- [ ] Product variants (size, color)
- [ ] Coupon/discount system
- [ ] Email notifications for orders
- [ ] Social sharing
- [ ] Product comparison
- [ ] Live chat support
- [ ] Analytics dashboard
- [ ] Export orders to CSV

## 🐛 Known Issues

None at the moment. Please report any issues on GitHub.

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Prisma](https://www.prisma.io/)
- [Tailwind CSS](https://tailwindcss.com/)
- [NextAuth.js](https://next-auth.js.org/)
- [Stripe](https://stripe.com/)
- [Zustand](https://zustand-demo.pmnd.rs/)

---

**Note:** This is a demonstration project. For production use, ensure you:
1. Set up proper error tracking (e.g., Sentry)
2. Configure analytics (e.g., Google Analytics)
3. Set up monitoring and logging
4. Implement proper backup strategies
5. Configure CDN for static assets
6. Set up CI/CD pipelines
7. Perform security audits
8. Implement rate limiting
9. Add comprehensive testing
10. Set up staging environment
