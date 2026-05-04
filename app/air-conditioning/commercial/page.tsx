import { Metadata } from 'next'
import { ProductGrid } from '@/components/products/ProductGrid'
import { getProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Commercial Air Conditioning',
  description: 'Commercial HVAC solutions for offices, hotels, hospitals and retail — cassette units, VRF systems, floor-standing and ceiling-concealed AC.',
}

export default async function CommercialACPage() {
  const products = await getProducts()
  const commercial = products.filter(p => p.category === 'commercial')
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">For Your Business</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Commercial Air Conditioning</h1>
          <p className="mt-3 text-zinc-400 max-w-xl">Cassette systems, VRF multi-split, floor-standing and ceiling-concealed units for offices, hotels, hospitals, and government facilities.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <ProductGrid products={commercial} columns={3} />
      </div>
    </div>
  )
}
