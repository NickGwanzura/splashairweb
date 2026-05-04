import { Metadata } from 'next'
import { ProductGrid } from '@/components/products/ProductGrid'
import { getProducts } from '@/lib/products'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'Refrigeration Equipment',
  description: 'Condensing units, evaporators, and walk-in cold room packages for supermarkets, pharmacies, and food processing in Zimbabwe.',
}

export default async function RefrigerationPage() {
  const products = await getProducts()
  const refrig = products.filter(p => p.category === 'refrigeration')
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Cold Chain Solutions</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Refrigeration Equipment</h1>
          <p className="mt-3 text-zinc-400 max-w-2xl">Complete cold chain solutions for supermarkets, pharmacies, abattoirs, and export facilities.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <SectionHeading eyebrow="Full Range" title="All Refrigeration Products" className="mb-6" />
        <ProductGrid products={refrig} columns={3} />
      </div>
    </div>
  )
}
