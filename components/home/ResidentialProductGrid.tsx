'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProductGrid } from '@/components/products/ProductGrid'
import { ProductFilter } from '@/components/products/ProductFilter'
import type { Product } from '@/types/product'

export function ResidentialProductGrid({ products }: { products: Product[] }) {
  const [selectedBrand, setSelectedBrand] = useState('All')
  const residential = products.filter(p => p.category === 'residential')
  const brands = [...new Set(residential.map(p => p.brand))]
  const filtered = selectedBrand === 'All'
    ? residential
    : residential.filter(p => p.brand === selectedBrand)

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="For Your Home" title="Residential Air Conditioners" />
          <Link
            href="/air-conditioning/residential"
            className="group/all inline-flex items-center gap-1.5 self-start whitespace-nowrap rounded-full border border-cyan-light/30 bg-cyan-pale/40 px-4 py-2 text-sm font-semibold text-cyan-DEFAULT transition-all duration-200 hover:border-cyan-light hover:bg-cyan-light hover:text-navy hover:shadow-[0_8px_18px_-8px_rgba(0,168,212,0.55)] sm:self-auto"
          >
            View All
            <ArrowRight size={15} className="transition-transform duration-200 group-hover/all:translate-x-0.5" />
          </Link>
        </div>
        <div className="mb-6">
          <ProductFilter brands={brands} selectedBrand={selectedBrand} onBrandChange={setSelectedBrand} />
        </div>
        <ProductGrid products={filtered.slice(0, 8)} />
      </div>
    </section>
  )
}
