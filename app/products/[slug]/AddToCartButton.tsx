'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, Check } from 'lucide-react'
import { Product } from '@/types/product'
import { useCart } from '@/components/cart/CartContext'

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem({
      productId: product.id,
      name: product.name,
      priceUSD: product.priceUSD,
      image: product.images[0],
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <button
      onClick={handleAdd}
      disabled={!product.inStock}
      aria-live="polite"
      className="btn-outline text-base py-3.5 disabled:cursor-not-allowed disabled:opacity-40"
    >
      <AnimatePresence mode="wait" initial={false}>
        {added ? (
          <motion.span
            key="added"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center gap-2"
          >
            <Check size={20} strokeWidth={2.6} />
            Added to Quote Cart
          </motion.span>
        ) : (
          <motion.span
            key="default"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center gap-2"
          >
            <ShoppingBag size={20} />
            Add to Quote Cart
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
