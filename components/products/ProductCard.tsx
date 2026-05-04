'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MessageCircle, ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'
import { Product } from '@/types/product'
import { Badge } from '@/components/ui/Badge'
import { useCart } from '@/components/cart/CartContext'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { formatUSD } from '@/lib/utils'

const cardVariants = {
  rest: {},
  hover: {},
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()

  const handleAddToQuote = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem({
      productId: product.id,
      name: product.name,
      priceUSD: product.priceUSD,
      image: product.images[0],
    })
  }

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="group relative flex flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      {/* Cyan top accent border on hover */}
      <motion.div
        variants={{
          rest: { scaleX: 0 },
          hover: { scaleX: 1 },
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 right-0 top-0 z-20 h-0.5 origin-left bg-gradient-to-r from-cyan-light to-cyan-DEFAULT"
      />

      <Link href={`/products/${product.slug}`} className="flex flex-1 flex-col">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-ice/40">
          {product.badge && (
            <div className="absolute left-3 top-3 z-10">
              <Badge label={product.badge} />
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/65 backdrop-blur-[1px]">
              <span className="rounded-full border border-gray-200 bg-white px-3 py-1 font-display text-sm font-bold text-gray-500 shadow-sm">
                Out of Stock
              </span>
            </div>
          )}
          <Image
            src={product.images[0] || '/images/placeholder-ac.jpg'}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {/* Subtle hover sheen */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col gap-2 p-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-400">{product.brand}</p>
          <h3 className="line-clamp-2 flex-1 font-display text-sm font-bold leading-snug text-navy transition-colors group-hover:text-brand">
            {product.name}
          </h3>

          {/* Specs quick pills */}
          {(product.btu || product.isInverter) && (
            <div className="flex flex-wrap gap-1.5">
              {product.btu && (
                <span className="rounded-full bg-ice px-2 py-0.5 text-xs font-medium text-navy ring-1 ring-inset ring-cyan-light/20 tabular-nums">
                  {(product.btu / 1000).toFixed(0)}K BTU
                </span>
              )}
              {product.isInverter && (
                <span className="rounded-full bg-cyan-pale px-2 py-0.5 text-xs font-medium text-cyan-DEFAULT ring-1 ring-inset ring-cyan-light/30">
                  Inverter
                </span>
              )}
              {product.energyRating && (
                <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-200">
                  {product.energyRating}
                </span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="mt-auto flex items-baseline gap-2 pt-2">
            <span className="font-display text-xl font-extrabold text-navy tabular-nums">
              {formatUSD(product.priceUSD)}
            </span>
            {product.originalPriceUSD && (
              <span className="text-sm text-zinc-400 line-through tabular-nums">
                {formatUSD(product.originalPriceUSD)}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Actions */}
      <div className="flex gap-2 p-4 pt-0">
        <a
          href={buildWhatsAppLink(product.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-green-500 py-2.5 text-xs font-bold text-white shadow-[0_2px_8px_-2px_rgba(34,197,94,0.5)] transition-all duration-200 hover:bg-green-600 hover:shadow-[0_4px_14px_-4px_rgba(34,197,94,0.7)] active:scale-[0.97]"
          onClick={e => e.stopPropagation()}
        >
          <MessageCircle size={14} strokeWidth={2.4} />
          Enquire
        </a>
        <button
          onClick={handleAddToQuote}
          disabled={!product.inStock}
          className="flex items-center justify-center rounded-lg border border-navy/80 bg-white px-3 py-2.5 text-xs font-bold text-navy transition-all duration-200 hover:border-navy hover:bg-navy hover:text-white active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Add to quote cart"
        >
          <ShoppingBag size={14} strokeWidth={2.4} />
        </button>
      </div>
    </motion.div>
  )
}
