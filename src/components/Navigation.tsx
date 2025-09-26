'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCartIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { useCart } from '@/lib/cart-provider'

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { state } = useCart()

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                <img 
                  src="/images/image 2.png" 
                  alt="Vijaya Diary Logo" 
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div className="ml-3">
                <div className="text-lg font-bold text-gray-900">Vijaya Diary</div>
                <div className="text-xs text-gray-600">Milk Parlour</div>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-gray-700 hover:text-vijaya-red px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
              Products
            </Link>
            <Link href="/cart" className="text-gray-700 hover:text-vijaya-red p-2 relative">
              <ShoppingCartIcon className="h-6 w-6" />
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-vijaya-red text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {state.itemCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <Link href="/cart" className="text-gray-700 hover:text-vijaya-red p-2 relative">
              <ShoppingCartIcon className="h-6 w-6" />
              {state.itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-vijaya-red text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {state.itemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-vijaya-red p-2"
            >
              {isMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
            <Link href="/products" className="text-gray-700 hover:text-vijaya-red block px-3 py-2 rounded-md text-base font-medium">
              Products
            </Link>
            <Link href="/cart" className="text-gray-700 hover:text-vijaya-red flex items-center px-3 py-2 rounded-md text-base font-medium">
              Cart {state.itemCount > 0 && <span className="ml-2 bg-vijaya-red text-white text-xs rounded-full px-2 py-1">{state.itemCount}</span>}
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
