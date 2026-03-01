'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu, User, Heart, LogOut, Package } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Header() {
  const session = null // Temporary: Will be enabled after auth setup
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const totalItems = 0 // Temporary: Will be enabled after state setup

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white">
      <div className="container mx-auto px-4">
        {/* Top bar */}
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Package className="h-8 w-8" />
            <span className="text-xl font-bold">ModernShop</span>
          </Link>

          {/* Search bar - Desktop */}
          <div className="hidden flex-1 max-w-xl mx-8 lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search products..."
                className="w-full rounded-md border border-slate-300 py-2 pl-10 pr-4 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="hidden md:flex items-center space-x-1 text-slate-600 hover:text-slate-900"
            >
              <Heart className="h-5 w-5" />
              <span className="text-sm">Wishlist</span>
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              className="relative flex items-center space-x-1 text-slate-600 hover:text-slate-900"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-xs text-white">
                  {totalItems}
                </span>
              )}
              <span className="hidden md:inline text-sm">Cart</span>
            </Link>

            {/* User menu */}
            {session ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 text-slate-600 hover:text-slate-900">
                  <User className="h-5 w-5" />
                  <span className="hidden md:inline text-sm">{(session as any)?.user?.name}</span>
                </button>
                
                {/* Dropdown */}
                <div className="absolute right-0 mt-2 w-48 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="py-1">
                    <Link
                      href="/account"
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      My Account
                    </Link>
                    <Link
                      href="/orders"
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                    >
                      Orders
                    </Link>
                    {(session as any)?.user?.role === 'ADMIN' && (
                      <Link
                        href="/admin"
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {/* Sign out will be enabled after auth setup */}}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 flex items-center"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/signin">
                <Button size="sm">Sign In</Button>
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex space-x-8 py-3 text-sm">
          <Link href="/products" className="text-slate-600 hover:text-slate-900">
            All Products
          </Link>
          <Link href="/categories/electronics" className="text-slate-600 hover:text-slate-900">
            Electronics
          </Link>
          <Link href="/categories/clothing" className="text-slate-600 hover:text-slate-900">
            Clothing
          </Link>
          <Link href="/categories/books" className="text-slate-600 hover:text-slate-900">
            Books
          </Link>
          <Link href="/categories/home-garden" className="text-slate-600 hover:text-slate-900">
            Home & Garden
          </Link>
          <Link href="/deals" className="text-red-600 hover:text-red-700 font-medium">
            Deals
          </Link>
        </nav>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <input
              type="search"
              placeholder="Search products..."
              className="w-full rounded-md border border-slate-300 py-2 px-4 text-sm"
            />
            <nav className="flex flex-col space-y-2">
              <Link href="/products" className="text-slate-600 hover:text-slate-900 py-2">
                All Products
              </Link>
              <Link href="/categories/electronics" className="text-slate-600 hover:text-slate-900 py-2">
                Electronics
              </Link>
              <Link href="/categories/clothing" className="text-slate-600 hover:text-slate-900 py-2">
                Clothing
              </Link>
              <Link href="/categories/books" className="text-slate-600 hover:text-slate-900 py-2">
                Books
              </Link>
              <Link href="/categories/home-garden" className="text-slate-600 hover:text-slate-900 py-2">
                Home & Garden
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
