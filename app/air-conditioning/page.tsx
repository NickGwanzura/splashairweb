import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Home, Building2, Ruler } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProductGrid } from '@/components/products/ProductGrid'
import { getProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Air Conditioning',
  description: 'Shop residential and commercial air conditioners from LG, Midea, Daikin, and Carrier in Zimbabwe.',
}

const categories = [
  { href: '/air-conditioning/residential', icon: Home, label: 'Residential AC', sub: 'Split units for homes & apartments', color: 'bg-cyan-pale' },
  { href: '/air-conditioning/commercial', icon: Building2, label: 'Commercial AC', sub: 'Cassette, VRF, floor-standing', color: 'bg-blue-50' },
  { href: '/air-conditioning/by-room-size', icon: Ruler, label: 'Shop by Room Size', sub: 'Find the right BTU for your space', color: 'bg-green-50' },
]

export default async function AirConditioningPage() {
  const products = await getProducts()
  const allAC = products.filter(p => p.category === 'residential' || p.category === 'commercial')
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Our Range</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Air Conditioning</h1>
          <p className="mt-3 text-zinc-400 max-w-xl">LG, Midea, Daikin, Carrier — inverter and fixed units for every room size and application.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-12">
          {categories.map(({ href, icon: Icon, label, sub, color }) => (
            <Link key={href} href={href} className={`group flex items-center gap-4 rounded-2xl ${color} p-6 hover:shadow-md transition-shadow`}>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm">
                <Icon size={22} className="text-navy" />
              </div>
              <div className="flex-1">
                <p className="font-display font-bold text-navy">{label}</p>
                <p className="text-sm text-gray-500">{sub}</p>
              </div>
              <ArrowRight size={16} className="text-gray-300 group-hover:text-cyan-light transition-colors" />
            </Link>
          ))}
        </div>
        <SectionHeading eyebrow="Full Range" title="All Air Conditioners" className="mb-6" />
        <ProductGrid products={allAC} />
      </div>
    </div>
  )
}
