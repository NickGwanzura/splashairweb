import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Thermometer, Building2, ShieldCheck } from 'lucide-react'

export function RefrigerationCallout() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-ice/40 py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/4 hidden h-96 w-96 rounded-full bg-cyan-pale/70 blur-3xl lg:block"
      />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="group relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 shadow-[0_30px_60px_-20px_rgba(11,31,58,0.35)] ring-1 ring-black/5">
              <Image
                src="https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=1200&q=80"
                alt="Commercial refrigeration"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
            </div>
            {/* Decorative offset frame — desktop only */}
            <div
              aria-hidden
              className="absolute -bottom-3 -left-3 hidden h-full w-full rounded-2xl border border-cyan-light/40 lg:block lg:-z-10"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="section-eyebrow">Cold Chain Solutions</p>
            <h2 className="mb-4 mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy md:text-4xl lg:text-[2.625rem]">
              Cold Chain Solutions for Zimbabwean Business
            </h2>
            <p className="mb-6 max-w-xl leading-relaxed text-gray-600">
              From supermarkets to pharmacies, abattoirs to export facilities — Splash Air supplies and installs complete refrigeration systems. Condensing units, evaporators, and walk-in cold room packages available.
            </p>
            <div className="mb-8 space-y-3">
              {[
                { icon: Thermometer, text: 'Condensing units from 1HP to 10HP' },
                { icon: Building2, text: 'Walk-in cold rooms for any application' },
                { icon: ShieldCheck, text: 'Pharma-grade cold storage available' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="group/item flex items-center gap-3 text-sm text-gray-700">
                  <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-cyan-light/30 shadow-[0_4px_12px_-4px_rgba(0,168,212,0.25)] transition-all duration-200 group-hover/item:ring-cyan-light group-hover/item:shadow-[0_8px_18px_-6px_rgba(0,168,212,0.45)]">
                    <Icon size={16} className="text-cyan-DEFAULT transition-transform duration-200 group-hover/item:scale-110" strokeWidth={2.2} />
                  </div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
            <Link href="/refrigeration" className="btn-primary group/btn inline-flex gap-2">
              Shop Refrigeration
              <ArrowRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
