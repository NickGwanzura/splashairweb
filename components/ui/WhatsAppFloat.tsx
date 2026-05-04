'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { motion, AnimatePresence } from 'framer-motion'

export function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false)

  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full bg-green-500 text-white shadow-[0_10px_25px_-5px_rgba(34,197,94,0.55),0_4px_10px_-3px_rgba(0,0,0,0.2)] transition-[background-color,transform,padding,box-shadow] duration-200 ease-out hover:scale-[1.03] hover:bg-green-600 hover:shadow-[0_18px_35px_-8px_rgba(34,197,94,0.7),0_6px_14px_-4px_rgba(0,0,0,0.25)] active:scale-95 sm:right-6 safe-bottom"
      style={{ padding: hovered ? '12px 20px' : '14px' }}
      aria-label="Chat with Splash Air on WhatsApp"
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-300 opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-green-200 shadow-[0_0_8px_rgba(187,247,208,0.9)]" />
      </span>
      <MessageCircle size={24} strokeWidth={2.2} />
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden whitespace-nowrap text-sm font-semibold"
          >
            Chat with us
          </motion.span>
        )}
      </AnimatePresence>
    </a>
  )
}
