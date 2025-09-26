import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ProductGrid from '@/components/ProductGrid'

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-vijaya-cream">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Our Products</h1>
          <p className="text-lg text-gray-600">
            Fresh, high-quality dairy products delivered straight to your doorstep in Vijayawada
          </p>
        </div>
        
        <ProductGrid />
      </div>
      
      <Footer />
    </main>
  )
}
