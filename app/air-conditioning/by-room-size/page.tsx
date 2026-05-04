import { Metadata } from 'next'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProductGrid } from '@/components/products/ProductGrid'
import { getProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Shop AC by Room Size',
  description: 'Find the right BTU air conditioner for your room size. Splash Air Zimbabwe has units for small bedrooms to large open-plan offices.',
}

const roomGuide = [
  { label: 'Small Room', size: 'Up to 18m²', btu: '9,000 BTU', minBtu: 9000, maxBtu: 9999, example: 'Single bedroom, small study' },
  { label: 'Medium Room', size: '19m² – 27m²', btu: '12,000 BTU', minBtu: 12000, maxBtu: 13999, example: 'Double bedroom, small lounge' },
  { label: 'Large Room', size: '28m² – 36m²', btu: '18,000 BTU', minBtu: 18000, maxBtu: 19999, example: 'Main bedroom, dining room' },
  { label: 'Extra-Large Room', size: '37m² – 45m²', btu: '24,000 BTU', minBtu: 24000, maxBtu: 24999, example: 'Open-plan lounge, office' },
  { label: 'Oversized Space', size: '46m² – 70m²', btu: '30,000+ BTU', minBtu: 30000, maxBtu: 99999, example: 'Large open-plan, reception' },
]

export default async function ByRoomSizePage() {
  const products = await getProducts()
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Find Your Perfect Unit</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Shop by Room Size</h1>
          <p className="mt-3 text-zinc-400 max-w-xl">Select your room size to find the right BTU rating. All measurements in square metres.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-16">
          {roomGuide.map(room => {
            const count = products.filter(p => p.btu && p.btu >= room.minBtu && p.btu <= room.maxBtu).length
            return (
              <div key={room.label} className="rounded-2xl border border-gray-100 bg-ice p-5">
                <p className="font-display text-lg font-bold text-navy">{room.label}</p>
                <p className="text-sm text-cyan-light font-semibold">{room.size}</p>
                <p className="text-xs text-gray-500 mt-1">{room.example}</p>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-xs text-gray-400">Recommended: <strong className="text-navy">{room.btu}</strong></p>
                  <p className="text-xs text-gray-400 mt-0.5">{count} products</p>
                </div>
              </div>
            )
          })}
        </div>
        {roomGuide.map(room => {
          const roomProducts = products.filter(p => p.btu && p.btu >= room.minBtu && p.btu <= room.maxBtu)
          if (roomProducts.length === 0) return null
          return (
            <div key={room.label} className="mb-16">
              <SectionHeading title={room.label} eyebrow={room.size} className="mb-6" />
              <ProductGrid products={roomProducts} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
