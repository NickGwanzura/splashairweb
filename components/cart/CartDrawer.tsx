'use client'

import { X, ShoppingBag, MessageCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from './CartContext'
import { CartItem } from './CartItem'
import { formatUSD } from '@/lib/utils'

export function CartDrawer() {
  const { isOpen, closeCart, items, totalItems, totalUSD, sendQuoteViaWhatsApp, clearCart } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-40 bg-black/50"
          />
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-[0_0_60px_-15px_rgba(11,31,58,0.4)]"
          >
            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-gray-100 bg-gradient-to-b from-ice/60 to-white px-5 py-4">
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-light/40 to-transparent" />
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-cyan-light shadow-[0_4px_12px_-4px_rgba(11,31,58,0.4)]">
                  <ShoppingBag size={18} strokeWidth={2.2} />
                </div>
                <h2 className="font-display text-lg font-bold text-navy">
                  Quote Cart{' '}
                  <span className="font-semibold tabular-nums text-gray-400">
                    ({totalItems})
                  </span>
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition-all duration-200 hover:bg-gray-100 hover:text-navy active:scale-95"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5">
              {items.length === 0 ? (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-ice to-cyan-pale shadow-inner">
                    <ShoppingBag size={32} className="text-cyan-DEFAULT" strokeWidth={1.6} />
                  </div>
                  <p className="font-display text-base font-bold text-navy">Your quote cart is empty</p>
                  <p className="mt-1 max-w-[16rem] text-sm text-gray-500">
                    Add products to build a quote — we&apos;ll confirm pricing via WhatsApp.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {items.map(item => (
                    <CartItem key={item.productId} item={item} />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="space-y-3 border-t border-gray-100 bg-gradient-to-b from-white to-ice/40 px-5 py-4 safe-bottom">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-gray-500">Estimated Total</span>
                  <span className="font-display text-2xl font-extrabold text-navy tabular-nums">
                    {formatUSD(totalUSD)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-gray-400">
                  Final pricing confirmed via WhatsApp. Includes delivery quote.
                </p>
                <button onClick={sendQuoteViaWhatsApp} className="btn-whatsapp w-full">
                  <MessageCircle size={18} />
                  Send Quote via WhatsApp
                </button>
                <button
                  onClick={clearCart}
                  className="w-full py-1 text-xs font-medium text-gray-400 transition-colors hover:text-red-500"
                >
                  Clear cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
