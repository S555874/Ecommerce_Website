import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">ModernShop</h3>
            <p className="text-sm text-slate-600">
              Your one-stop shop for quality products at great prices.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-slate-600">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 font-semibold">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-slate-600 hover:text-slate-900">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-slate-600 hover:text-slate-900">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/deals" className="text-slate-600 hover:text-slate-900">
                  Deals
                </Link>
              </li>
              <li>
                <Link href="/new-arrivals" className="text-slate-600 hover:text-slate-900">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="mb-4 font-semibold">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="text-slate-600 hover:text-slate-900">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-slate-600 hover:text-slate-900">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-slate-600 hover:text-slate-900">
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-600 hover:text-slate-900">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-4 font-semibold">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="text-slate-600 hover:text-slate-900">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-600 hover:text-slate-900">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-slate-600 hover:text-slate-900">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-slate-200 pt-8 text-center text-sm text-slate-600">
          <p>&copy; {new Date().getFullYear()} ModernShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
