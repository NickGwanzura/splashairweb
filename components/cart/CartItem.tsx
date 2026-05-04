'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart, QuoteItem } from './CartContext'
import { formatUSD } from '@/lib/utils'

export function CartItem({ item }: { item: QuoteItem }) {
  const { removeItem, updateQuantity } = useCart()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30, height: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-3 py-4"
    >
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-gray-50 to-ice/40 ring-1 ring-gray-100">
        {item.image ? (
          <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-1 text-center text-[10px] text-gray-300">
            No Image
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 min-w-0">
        <p className="line-clamp-2 font-display text-sm font-semibold leading-snug text-navy">{item.name}</p>
        <p className="font-display text-base font-bold text-brand tabular-nums">{formatUSD(item.priceUSD)}</p>
        <div className="mt-auto flex items-center gap-2">
          <div className="flex items-center overflow-hidden rounded-full border border-gray-200 bg-white">
            <button
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="flex h-7 w-7 items-center justify-center text-gray-500 transition-colors hover:bg-ice hover:text-cyan-DEFAULT disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <Minus size={12} strokeWidth={2.4} />
            </button>
            <span className="w-7 text-center text-sm font-semibold text-navy tabular-nums">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              className="flex h-7 w-7 items-center justify-center text-gray-500 transition-colors hover:bg-ice hover:text-cyan-DEFAULT"
              aria-label="Increase quantity"
            >
              <Plus size={12} strokeWidth={2.4} />
            </button>
          </div>
          <button
            onClick={() => removeItem(item.productId)}
            className="ml-auto flex h-7 w-7 items-center justify-center rounded-full text-gray-400 transition-all duration-200 hover:bg-red-50 hover:text-red-500 active:scale-95"
            aria-label="Remove item"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
