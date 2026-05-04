'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ProductGalleryProps {
  images: string[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0)
  const allImages = images.length > 0 ? images : ['/images/placeholder-ac.jpg']

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="group relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-ice/40 ring-1 ring-gray-100 shadow-card">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={allImages[selected]}
              alt={`${productName} — view ${selected + 1}`}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </AnimatePresence>
        {/* Image counter (when multiple) */}
        {allImages.length > 1 && (
          <div className="absolute bottom-3 right-3 rounded-full border border-white/30 bg-navy/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md tabular-nums">
            {String(selected + 1).padStart(2, '0')}
            <span className="mx-1 text-white/40">/</span>
            {String(allImages.length).padStart(2, '0')}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {allImages.length > 1 && (
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-hide">
          {allImages.map((img, i) => {
            const isActive = i === selected
            return (
              <button
                key={i}
                onClick={() => setSelected(i)}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={isActive}
                className={cn(
                  'group/thumb relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-gray-50 transition-all duration-200',
                  isActive
                    ? 'ring-2 ring-cyan-light ring-offset-2 ring-offset-white shadow-[0_4px_14px_-4px_rgba(0,197,239,0.55)]'
                    : 'ring-1 ring-gray-200 hover:ring-navy/30 hover:-translate-y-0.5'
                )}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${i + 1}`}
                  fill
                  className={cn(
                    'object-cover transition-all duration-300',
                    isActive ? 'opacity-100' : 'opacity-80 group-hover/thumb:opacity-100'
                  )}
                  sizes="64px"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
