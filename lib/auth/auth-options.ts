// Auth options - simplified for demo mode (no database)
// When database is configured, uncomment the PrismaAdapter and providers

import { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: NextAuthOptions = {
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/signin',
    error: '/signin',
  },
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        // Demo mode - no database connection
        // When database is configured, add Prisma user lookup here
        return null
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { token: any; user: any }) {
      if (user) {
        return { ...token, id: user.id, role: user.role }
      }
      return token
    },
    async session({ session, token }: { session: any; token: any }) {
      return {
        ...session,
        user: { ...session.user, id: token.id, role: token.role },
      }
    },
  },
  secret: process.env.NEXTAUTH_SECRET || 'demo-secret-key-change-in-production',
}
