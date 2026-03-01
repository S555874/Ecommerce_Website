// Auth session helpers - simplified for demo mode (no database)
// When database is configured, replace with actual NextAuth session logic

export async function getCurrentUser() {
  // Returns null in demo mode - no authenticated user
  return null
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error('Unauthorized')
  }
  return user
}

export async function requireAdmin() {
  const user = await getCurrentUser()
  if (!user || (user as any).role !== 'ADMIN') {
    throw new Error('Forbidden - Admin access required')
  }
  return user
}
