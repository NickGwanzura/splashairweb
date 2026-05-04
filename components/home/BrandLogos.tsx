'use client'

import { motion } from 'framer-motion'

const brands = ['LG', 'Midea', 'Daikin', 'Carrier', 'Embraco', 'Copeland', 'Tecumseh', 'Bitzer', 'Ingco', 'Testo', 'Gree', 'Aux']

export function BrandLogos() {
  return (
    <section className="overflow-hidden border-y border-gray-100 bg-gradient-to-b from-white via-ice to-white py-12">
      <div className="mb-5 text-center">
        <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
          <span aria-hidden className="h-px w-8 bg-gray-200" />
          Brands We Stock &amp; Service
          <span aria-hidden className="h-px w-8 bg-gray-200" />
        </p>
      </div>
      <div
        className="relative"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex items-center gap-14 whitespace-nowrap"
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="flex-shrink-0 select-none font-display text-2xl font-black text-gray-300 transition-all duration-200 hover:scale-110 hover:text-navy md:text-3xl"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
