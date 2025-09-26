'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingBagIcon, DevicePhoneMobileIcon, UserIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

const steps = [
  {
    icon: ShoppingBagIcon,
    title: 'Browse & Add to Cart',
    description: 'Select from our fresh dairy products and add them to your cart with desired quantities',
    step: '01'
  },
  {
    icon: UserIcon,
    title: 'Enter Your Details',
    description: 'Provide your name and phone number for order confirmation and delivery coordination',
    step: '02'
  },
  {
    icon: DevicePhoneMobileIcon,
    title: 'Send via WhatsApp',
    description: 'Your order is sent directly to us via WhatsApp for quick processing and confirmation',
    step: '03'
  },
  {
    icon: CheckCircleIcon,
    title: 'Get Fresh Delivery',
    description: 'We confirm your order and deliver fresh dairy products to your doorstep',
    step: '04'
  }
]

export default function HowItWorks() {
  return (
    <section className="py-16 bg-vijaya-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ordering fresh dairy products is simple! Browse, add to cart, and send your order via WhatsApp.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative text-center"
            >
              {/* Step Number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-vijaya-red text-white rounded-full flex items-center justify-center font-bold text-lg z-10">
                {step.step}
              </div>

              {/* Icon Container */}
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative">
                <div className="w-16 h-16 bg-vijaya-green-light rounded-full flex items-center justify-center mx-auto mb-6">
                  <step.icon className="h-8 w-8 text-vijaya-green" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector Line (hidden on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-vijaya-yellow-light transform -translate-y-1/2 z-0">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-4 border-l-vijaya-yellow border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-vijaya-red to-vijaya-green rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Delivery?
            </h3>
            <p className="text-vijaya-red-light mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us for their daily dairy needs. 
              Fresh products, reliable delivery, competitive prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center px-6 py-3 bg-white text-vijaya-red font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Start Shopping
              </Link>
              <Link
                href="/cart"
                className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-vijaya-green transition-colors duration-200"
              >
                View Cart
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
