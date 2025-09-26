'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCartIcon, HeartIcon, FunnelIcon, MinusIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'
import { useCart } from '@/lib/cart-provider'

const products = [
  {
    id: '1',
    name: 'Gold(Full cream)',
    price: 38,
    image: 'gold.jfif',
    unit: '500 ml',
    category: 'Milk'
  },
  {
    id: '2',
    name: 'Green(Standardised)',
    price: 32,
    image: 'green.jfif',
    unit: '500 ml',
    category: 'Milk'
  },
  {
    id: '3',
    name: 'Curd Sachet STD 425g',
    price: 38,
    image: 'curd 425.webp',
    unit: '425 g',
    category: 'Curd'
  },
  {
    id: '4',
    name: 'Gold Small',
    price: 12,
    image: 'gold small.png',
    unit: '140 ml',
    category: 'Milk'
  },
  {
    id: '5',
    name: 'Curd Sachet STD 125g',
    price: 10,
    image: 'curd 125.png',
    unit: '125 g',
    category: 'Curd'
  }
]

const categories = ['All', 'Milk', 'Curd']

export default function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [favorites, setFavorites] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)
  const { state, addItem, removeItem, updateQuantity } = useCart()

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]

  const filteredProducts = products.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  )

  // Helper function to get quantity of item in cart
  const getCartItemQuantity = (productId: string) => {
    const cartItem = state.items.find(item => item.id === productId)
    return cartItem ? cartItem.quantity : 0
  }

  // Helper function to check if item is in cart
  const isInCart = (productId: string) => {
    return state.items.some(item => item.id === productId)
  }

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    )
  }

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      unit: product.unit,
      category: product.category
    })
  }

  const handleIncreaseQuantity = (productId: string) => {
    const currentQuantity = getCartItemQuantity(productId)
    updateQuantity(productId, currentQuantity + 1)
  }

  const handleDecreaseQuantity = (productId: string) => {
    const currentQuantity = getCartItemQuantity(productId)
    if (currentQuantity > 1) {
      updateQuantity(productId, currentQuantity - 1)
    } else {
      removeItem(productId)
    }
  }

  return (
    <div>
      {/* Filters */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            {filteredProducts.length} Products
          </h2>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg"
          >
            <FunnelIcon className="h-5 w-5 mr-2" />
            Filters
          </button>
        </div>

        <div className={`${showFilters ? 'block' : 'hidden'} md:block`}>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  selectedCategory === category
                    ? 'bg-vijaya-red text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-vijaya-cream'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
          >
            {/* Product Image */}
            <div className="relative h-48 bg-vijaya-cream overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-vijaya-cream to-vijaya-red-light flex items-center justify-center">
                {product.image ? (
                  <img 
                    src={`/images/${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <span className="text-vijaya-red font-semibold text-lg">{product.category}</span>
                  </div>
                )}
              </div>
              
              {/* Favorite Button */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
              >
                {favorites.includes(product.id) ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <HeartIcon className="h-5 w-5 text-gray-400" />
                )}
              </button>

              {/* Category Badge */}
              <div className="absolute top-3 left-3 px-2 py-1 bg-vijaya-red text-white text-xs font-semibold rounded-full">
                {product.category}
              </div>
            </div>

            {/* Product Info */}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {product.name}
              </h3>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xl font-bold text-vijaya-red">
                  ₹{product.price}
                </span>
                <span className="text-sm text-gray-500">
                  {product.unit}
                </span>
              </div>
              
              {/* Cart Controls */}
              {isInCart(product.id) ? (
                <div className="space-y-2">
                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                    <button
                      onClick={() => handleDecreaseQuantity(product.id)}
                      className="p-1 bg-white rounded-md shadow-sm hover:shadow-md transition-shadow duration-200 text-gray-600 hover:text-vijaya-red"
                    >
                      <MinusIcon className="h-4 w-4" />
                    </button>
                    
                    <span className="font-semibold text-gray-900 px-4">
                      {getCartItemQuantity(product.id)}
                    </span>
                    
                    <button
                      onClick={() => handleIncreaseQuantity(product.id)}
                      className="p-1 bg-white rounded-md shadow-sm hover:shadow-md transition-shadow duration-200 text-gray-600 hover:text-vijaya-green"
                    >
                      <PlusIcon className="h-4 w-4" />
                    </button>
                  </div>
                  
                  {/* Remove from Cart */}
                  <button
                    onClick={() => removeItem(product.id)}
                    className="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors duration-200 flex items-center justify-center font-semibold"
                  >
                    <TrashIcon className="h-4 w-4 mr-2" />
                    Remove from Cart
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-vijaya-green text-white py-2 px-4 rounded-lg hover:bg-vijaya-green-dark transition-colors duration-200 flex items-center justify-center font-semibold group-hover:scale-105 transform transition-transform duration-200"
                >
                  <ShoppingCartIcon className="h-5 w-5 mr-2" />
                  Add to Cart
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found in this category.</p>
        </div>
      )}
    </div>
  )
}
