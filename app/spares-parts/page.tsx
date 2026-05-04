import { Metadata } from 'next'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProductGrid } from '@/components/products/ProductGrid'
import { getProducts } from '@/lib/products'
import { spareCategories } from '@/data/categories'

export const metadata: Metadata = {
  title: 'HVAC Spares & Parts',
  description: 'Over 500 HVAC/R spare parts in stock — compressors, refrigerant gas, copper fittings, tools, and more. Available in Harare.',
}

export default async function SparesPartsPage() {
  const products = await getProducts()
  const spares = products.filter(p => p.category === 'spares')
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Always in Stock</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Spares & Parts</h1>
          <p className="mt-3 text-zinc-400 max-w-xl">500+ HVAC/R spare parts available. Compressors, gas refrigerants, copper products, tools and more.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <SectionHeading eyebrow="Browse by Category" title="Parts Categories" className="mb-6" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 mb-16">
          {spareCategories.map(cat => (
            <a key={cat.id} id={cat.slug} href={`#${cat.slug}`} className="group flex flex-col items-center gap-2 rounded-xl border border-gray-100 bg-white p-4 text-center hover:border-cyan-light hover:shadow-sm transition-all">
              <span className="text-2xl">{cat.icon}</span>
              <p className="text-xs font-semibold text-navy group-hover:text-cyan-DEFAULT leading-tight">{cat.label}</p>
              <span className="text-xs text-gray-400">{cat.count} items</span>
            </a>
          ))}
        </div>
        <SectionHeading eyebrow="Featured" title="Popular Spares" className="mb-6" />
        <ProductGrid products={spares} columns={4} />
        <div className="mt-12 rounded-2xl bg-navy p-8 text-center">
          <h3 className="font-display text-2xl font-bold text-white mb-3">Can&apos;t Find What You Need?</h3>
          <p className="text-zinc-400 mb-5">Our Msasa warehouse stocks thousands of parts. WhatsApp us your model number and we&apos;ll find the exact part.</p>
          <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}?text=Hi%20Splash%20Air%2C%20I%27m%20looking%20for%20a%20spare%20part.%20The%20model%20number%20is%3A`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex">WhatsApp Parts Request</a>
        </div>
      </div>
    </div>
  )
}
