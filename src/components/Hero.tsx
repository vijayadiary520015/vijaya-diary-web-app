'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-vijaya-cream via-white to-vijaya-beige py-20 sm:py-32">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Fresh Milk &{' '}
              <span className="text-vijaya-red">Dairy Products</span>
              <br />
              from Vijaya Diary
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0">
              Get farm-fresh milk, curd, and dairy products delivered to your doorstep from 
              Vijaya Diary Milk Parlour, Singh Nagar, Vijayawada. Quality guaranteed since decades.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/products"
                className="inline-flex items-center px-6 py-3 bg-vijaya-green text-white font-semibold rounded-lg hover:bg-vijaya-green-dark transition-colors duration-200"
              >
                Shop Now
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
              
              <Link
                href="/cart"
                className="inline-flex items-center px-6 py-3 border-2 border-vijaya-red text-vijaya-red font-semibold rounded-lg hover:bg-vijaya-red-light transition-colors duration-200"
              >
                View Cart
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 text-center lg:text-left">
              <div>
                <div className="text-2xl font-bold text-gray-900">60+</div>
                <div className="text-sm text-gray-600">Years of Trust</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Pure & Fresh</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">Local</div>
                <div className="text-sm text-gray-600">Singh Nagar</div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <div className="w-full h-96 lg:h-[500px] rounded-2xl bg-gradient-to-br from-vijaya-red-light to-vijaya-cream shadow-2xl overflow-hidden">
                {/* 60 Years Legacy Image */}
                <img 
                  src="/images/vijaya_centered_2.jpg" 
                  alt="60 Years of Vijaya Diary" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-vijaya-green rounded-full shadow-lg flex items-center justify-center text-white"
              >
                <span className="text-sm font-semibold">100% Pure</span>
              </motion.div>
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-vijaya-red rounded-full shadow-lg flex items-center justify-center text-white"
              >
                <span className="text-xs font-semibold">Organic</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
