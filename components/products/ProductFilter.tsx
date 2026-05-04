'use client'

import { cn } from '@/lib/utils'

interface ProductFilterProps {
  brands: string[]
  selectedBrand: string
  onBrandChange: (brand: string) => void
}

export function ProductFilter({ brands, selectedBrand, onBrandChange }: ProductFilterProps) {
  const allBrands = ['All', ...brands]

  return (
    <div className="-mx-1 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 scrollbar-hide sm:flex-wrap sm:overflow-visible sm:pb-0">
      {allBrands.map(brand => {
        const isActive = selectedBrand === brand
        return (
          <button
            key={brand}
            onClick={() => onBrandChange(brand)}
            className={cn(
              'flex-shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold transition-all duration-200',
              isActive
                ? 'border-navy bg-navy text-white shadow-[0_6px_16px_-6px_rgba(11,31,58,0.5)]'
                : 'border-gray-200 bg-white text-gray-600 hover:-translate-y-0.5 hover:border-navy hover:text-navy hover:shadow-[0_4px_12px_-4px_rgba(11,31,58,0.2)]'
            )}
            aria-pressed={isActive}
          >
            {brand}
          </button>
        )
      })}
    </div>
  )
}
