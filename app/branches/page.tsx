import { Metadata } from 'next'
import { Map as MapIcon } from 'lucide-react'
import { BranchCard } from '@/components/ui/BranchCard'
import { branches } from '@/data/branches'

export const metadata: Metadata = {
  title: 'Our Branches',
  description: 'Find a Splash Air Zimbabwe branch near you. Harare (Msasa & CBD), Bulawayo, Mutare, and Gweru.',
}

export default function BranchesPage() {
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
          <p className="section-eyebrow">Nationwide Coverage</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
            Our{' '}
            <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
              Branches
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            <span className="tabular-nums">5</span> branches across Zimbabwe — fully stocked with AC units, refrigeration equipment, and HVAC spares.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map(branch => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>
        <div className="mt-12 flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-dashed border-gray-200 bg-gradient-to-b from-ice/40 to-white">
          <div className="px-8 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white ring-1 ring-cyan-light/30 shadow-[0_4px_14px_-4px_rgba(0,168,212,0.3)]">
              <MapIcon size={24} className="text-cyan-DEFAULT" strokeWidth={1.8} />
            </div>
            <p className="font-display text-lg font-bold text-navy">Interactive Map</p>
            <p className="mt-1 text-sm text-gray-500">
              Add <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-navy">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to enable Google Maps.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
