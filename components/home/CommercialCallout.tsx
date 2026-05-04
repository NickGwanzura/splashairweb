import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function CommercialCallout() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 lg:py-32">
      <Image
        src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1920&q=80"
        alt="Commercial building"
        fill
        className="object-cover opacity-25"
        sizes="100vw"
      />
      {/* Layered cinematic gradient */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/70 to-navy/95" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,31,58,0.7)_70%)]" />
      {/* Ambient cyan glow */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-DEFAULT/10 blur-3xl lg:block" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center lg:px-6">
        <p className="section-eyebrow justify-center">Commercial HVAC</p>
        <h2 className="mx-auto mb-5 mt-3 max-w-3xl font-display text-[clamp(2rem,5.5vw,4rem)] font-black leading-[1.05] tracking-tight text-white">
          Powerful Cooling for Every{' '}
          <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
            Zimbabwean
          </span>{' '}
          Business
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          Cassette systems, VRF/VRV multi-split, rooftop packaged units. Trusted by contractors, hotels, hospitals, and government institutions.
        </p>
        <div className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {['Cassette Units', 'VRF Systems', 'Floor-Standing', 'Ceiling Concealed', 'Rooftop Units'].map(t => (
            <span
              key={t}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-sm transition-all duration-200 hover:border-cyan-light/50 hover:bg-cyan-light/10 hover:text-cyan-light sm:px-4 sm:text-sm"
            >
              {t}
            </span>
          ))}
        </div>
        <Link
          href="/air-conditioning/commercial"
          className="btn-primary group/btn inline-flex gap-2 px-7 py-3.5 text-base"
        >
          Shop Commercial AC
          <ArrowRight size={18} className="transition-transform duration-200 group-hover/btn:translate-x-0.5" />
        </Link>
      </div>
    </section>
  )
}
