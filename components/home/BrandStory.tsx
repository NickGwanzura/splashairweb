import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function BrandStory() {
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* Soft ambient background — desktop only */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 hidden h-96 w-96 rounded-full bg-cyan-pale/60 blur-3xl lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="group relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 shadow-[0_30px_60px_-20px_rgba(11,31,58,0.35)] ring-1 ring-black/5">
              <Image
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80"
                alt="Splash Air technician installing AC unit"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent" />
              {/* Years badge */}
              <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-navy/85 p-4 text-white backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
                <p className="font-display text-3xl font-black leading-none tabular-nums">
                  <span className="bg-gradient-to-br from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">10+</span>
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-zinc-300">Years in Zimbabwe</p>
              </div>
            </div>
            {/* Decorative offset frame — desktop only */}
            <div
              aria-hidden
              className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-2xl border border-cyan-light/40 lg:block lg:-z-10"
            />
          </div>

          <div>
            <SectionHeading eyebrow="Our Story" title="Your Climate, Perfected." className="mb-5" />
            <p className="text-gray-600 leading-relaxed mb-4">
              Since 2014, Splash Air Zimbabwe has been the trusted name in air conditioning, refrigeration, and HVAC solutions across Zimbabwe. We supply homeowners, contractors, businesses, and government institutions with world-class products and unmatched after-sales support.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              With branches in Harare, Bulawayo, Mutare, and Gweru, our nationwide network of certified technicians ensures that every installation is done right — the first time. From a single bedroom unit to a multi-zone VRF system for a hotel, we deliver comfort you can count on.
            </p>
            <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
              {[
                { stat: '5,000+', label: 'Installations' },
                { stat: '50+', label: 'Technicians' },
                { stat: '5', label: 'Branches' },
              ].map(({ stat, label }) => (
                <div
                  key={label}
                  className="group relative overflow-hidden rounded-xl border border-cyan-light/15 bg-gradient-to-b from-ice to-white p-3 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-light/40 hover:shadow-[0_10px_24px_-12px_rgba(0,168,212,0.45)]"
                >
                  {/* Top accent line */}
                  <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-cyan-light to-cyan-DEFAULT transition-transform duration-300 group-hover:scale-x-100" />
                  <p className="font-display text-2xl font-extrabold text-navy tabular-nums">{stat}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-gray-500">{label}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn-primary group/btn inline-flex gap-2">
              Our Story
              <ArrowRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
