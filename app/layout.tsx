import type { Metadata } from 'next'
import { Sora, Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartProvider } from '@/components/cart/CartContext'
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat'

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Splash Air Zimbabwe | Air Conditioning & HVAC Solutions',
    template: '%s | Splash Air Zimbabwe',
  },
  description:
    "Zimbabwe's trusted supplier of residential and commercial air conditioners, refrigeration equipment, and HVAC spares. LG, Midea, Daikin. Harare, Bulawayo, Mutare.",
  openGraph: {
    type: 'website',
    locale: 'en_ZW',
    url: 'https://splashair.co.zw',
    siteName: 'Splash Air Zimbabwe',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
  keywords: [
    'air conditioning Zimbabwe',
    'HVAC Harare',
    'LG aircon Zimbabwe',
    'Midea Zimbabwe',
    'split unit Harare',
    'inverter aircon Zimbabwe',
    'refrigeration Zimbabwe',
    'HVAC spares Harare',
  ],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://splashair.co.zw'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  )
}
