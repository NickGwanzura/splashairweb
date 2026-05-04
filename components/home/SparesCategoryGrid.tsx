import Link from 'next/link'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { spareCategories } from '@/data/categories'

export function SparesCategoryGrid() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-10 text-center">
          <SectionHeading
            eyebrow="Always in Stock"
            title="Spares & Parts"
            subtitle="Over 500 HVAC/R spare parts and tools available for immediate collection or delivery."
            centered
          />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {spareCategories.map(cat => (
            <Link
              key={cat.id}
              href={`/spares-parts#${cat.slug}`}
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
            </Link>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/spares-parts" className="btn-primary group/btn inline-flex gap-2">
            Browse All Spares
            <span className="transition-transform duration-200 group-hover/btn:translate-x-0.5">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
