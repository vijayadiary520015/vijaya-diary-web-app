import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-vijaya-cream to-white">
      <Navigation />
      <Hero />
      <HowItWorks />
      <Footer />
    </main>
  )
}
