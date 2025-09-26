'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrashIcon, MinusIcon, PlusIcon, DevicePhoneMobileIcon } from '@heroicons/react/24/outline'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useCart } from '@/lib/cart-provider'
import { ADMIN_CONFIG, formatWhatsAppMessage } from '@/lib/admin-config'
import Link from 'next/link'

export default function CartPage() {
  const { state, removeItem, updateQuantity } = useCart()
  const [phoneNumber, setPhoneNumber] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [isOrderSent, setIsOrderSent] = useState(false)

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeItem(id)
    } else {
      updateQuantity(id, newQuantity)
    }
  }

  const sendWhatsAppOrder = () => {
    if (!phoneNumber.trim() || !customerName.trim()) {
      alert('Please enter your name and phone number')
      return
    }

    // Create order message using the utility function
    const orderMessage = formatWhatsAppMessage(customerName, phoneNumber, state.items, state.total)

    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${ADMIN_CONFIG.whatsapp}?text=${encodeURIComponent(orderMessage)}`
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank')
    setIsOrderSent(true)
  }

  if (state.items.length === 0) {
    return (
      <main className="min-h-screen bg-vijaya-cream">
        <Navigation />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart</h1>
            <p className="text-lg text-gray-600 mb-8">Your cart is empty</p>
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 bg-vijaya-green text-white font-semibold rounded-lg hover:bg-vijaya-green-dark transition-colors duration-200"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
        
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-vijaya-cream">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              {state.items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center p-6 border-b border-gray-200 last:border-b-0"
                >
                  {/* Product Image */}
                  <div className="w-20 h-20 bg-vijaya-cream rounded-lg flex items-center justify-center mr-4">
                    <span className="text-vijaya-red font-semibold text-xs">{item.category}</span>
                  </div>
                  
                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-gray-600">{item.unit}</p>
                    <p className="text-lg font-bold text-vijaya-red">₹{item.price}</p>
                  </div>
                  
                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2 mr-4">
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1 rounded-full bg-vijaya-cream hover:bg-vijaya-cream-dark transition-colors duration-200"
                    >
                      <MinusIcon className="h-4 w-4 text-vijaya-red" />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 rounded-full bg-vijaya-cream hover:bg-vijaya-cream-dark transition-colors duration-200"
                    >
                      <PlusIcon className="h-4 w-4 text-vijaya-green" />
                    </button>
                  </div>
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Details</h2>
              
              {/* Customer Information */}
              {!isOrderSent && (
                <div className="mb-6 border-b pb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Your Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vijaya-red focus:border-transparent"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-vijaya-red focus:border-transparent"
                        placeholder="+91 9876543210"
                      />
                    </div>
                  </div>
                </div>
              )}
              
              {/* Order Summary */}
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items ({state.itemCount})</span>
                  <span className="font-semibold">₹{state.total.toFixed(2)}</span>
                </div>
                <hr className="my-3" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-vijaya-red">₹{state.total.toFixed(2)}</span>
                </div>
              </div>
              
              {/* Order Actions */}
              {!isOrderSent ? (
                <div className="space-y-3">
                  <button
                    onClick={sendWhatsAppOrder}
                    disabled={!phoneNumber.trim() || !customerName.trim() || state.items.length === 0}
                    className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center ${
                      phoneNumber.trim() && customerName.trim() && state.items.length > 0
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <DevicePhoneMobileIcon className="h-5 w-5 mr-2" />
                    Send Order via WhatsApp
                  </button>
                  <p className="text-xs text-gray-500 text-center">
                    Your order will be sent to our WhatsApp for confirmation
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <p className="text-green-800 font-medium">Order Sent Successfully! 🎉</p>
                    <p className="text-green-700 text-sm mt-2">
                      We'll contact you shortly on WhatsApp to confirm your order and arrange delivery.
                    </p>
                  </div>
                  <Link
                    href="/products"
                    className="inline-flex items-center px-4 py-2 bg-vijaya-green text-white font-semibold rounded-lg hover:bg-vijaya-green-dark transition-colors duration-200"
                  >
                    Continue Shopping
                  </Link>
                </div>
              )}
              
              {!isOrderSent && (
                <Link
                  href="/products"
                  className="block text-center text-vijaya-red hover:text-vijaya-red-dark mt-4 font-medium"
                >
                  Continue Shopping
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  )
}
