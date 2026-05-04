import { Metadata } from 'next'
import { ProductGrid } from '@/components/products/ProductGrid'
import { getProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Residential Air Conditioners',
  description: 'Shop inverter and fixed residential split AC units from LG, Midea, Daikin and Carrier. Available in Harare, Bulawayo, Mutare.',
}

export default async function ResidentialACPage() {
  const products = await getProducts()
  const residential = products.filter(p => p.category === 'residential')
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">For Your Home</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Residential Air Conditioners</h1>
          <p className="mt-3 text-zinc-400 max-w-xl">Inverter and fixed split units for bedrooms, lounges, and open-plan spaces. All solar-compatible and load-shedding ready.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <ProductGrid products={residential} />
      </div>
    </div>
  )
}
