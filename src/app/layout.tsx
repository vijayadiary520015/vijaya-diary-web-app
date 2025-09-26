import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/cart-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Vijaya Diary Milk Parlour - Fresh Milk & Dairy Products | Singh Nagar, Vijayawada',
  description: 'Fresh milk and dairy products from Vijaya Diary Milk Parlour, Singh Nagar, Vijayawada. Quality dairy products delivered to your doorstep.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}
