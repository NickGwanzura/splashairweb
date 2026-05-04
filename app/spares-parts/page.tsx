import { Metadata } from 'next'
import { MessageCircle, Wrench } from 'lucide-react'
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
      {/* Hero */}
      <div className="relative overflow-hidden bg-navy py-16 lg:py-24">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-0 hidden h-96 w-96 rounded-full bg-cyan-DEFAULT/15 blur-3xl lg:block" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 hidden h-96 w-96 rounded-full bg-brand/25 blur-3xl lg:block" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
          <p className="section-eyebrow">Always in Stock</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
            Spares &amp;{' '}
            <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
              Parts
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            <strong className="tabular-nums text-white">500+</strong> HVAC/R spare parts available. Compressors, gas refrigerants, copper products, tools and more.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
        <SectionHeading eyebrow="Browse by Category" title="Parts Categories" className="mb-6" />
        <div className="mb-16 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {spareCategories.map(cat => (
            <a
              key={cat.id}
              id={cat.slug}
              href={`#${cat.slug}`}
              className="group relative flex flex-col items-center gap-2 overflow-hidden rounded-xl border border-gray-100 bg-gradient-to-b from-white to-ice/30 p-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-light/60 hover:shadow-[0_12px_28px_-12px_rgba(0,168,212,0.4)]"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-center scale-x-0 bg-gradient-to-r from-transparent via-cyan-light to-transparent transition-transform duration-300 group-hover:scale-x-100" />
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-pale/60 text-2xl transition-all duration-200 group-hover:scale-110 group-hover:bg-cyan-pale group-hover:shadow-[0_4px_14px_-4px_rgba(0,168,212,0.5)]">
                {cat.icon}
              </div>
              <p className="font-display text-xs font-semibold leading-tight text-navy transition-colors group-hover:text-cyan-DEFAULT">
                {cat.label}
              </p>
              <span className="text-[11px] text-gray-400 tabular-nums">{cat.count} items</span>
            </a>
          ))}
        </div>
        <SectionHeading eyebrow="Featured" title="Popular Spares" className="mb-6" />
        <ProductGrid products={spares} columns={4} />

        {/* CTA */}
        <div className="relative mt-16 overflow-hidden rounded-2xl bg-navy p-8 text-center sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-cyan-DEFAULT/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-brand/25 blur-3xl" />
          <div className="relative">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur-md">
              <Wrench size={22} className="text-cyan-light" strokeWidth={2.2} />
            </div>
            <h3 className="mb-3 font-display text-2xl font-bold text-white md:text-3xl">
              Can&apos;t Find What You Need?
            </h3>
            <p className="mx-auto mb-6 max-w-md text-zinc-300">
              Our Msasa warehouse stocks thousands of parts. WhatsApp us your model number and we&apos;ll find the exact part.
            </p>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}?text=Hi%20Splash%20Air%2C%20I%27m%20looking%20for%20a%20spare%20part.%20The%20model%20number%20is%3A`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex"
            >
              <MessageCircle size={18} />
              WhatsApp Parts Request
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
