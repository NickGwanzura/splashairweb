'use client'

import { useState } from 'react'
import { X, Truck } from 'lucide-react'

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className="relative overflow-hidden bg-navy-mid px-4 py-2 text-center text-xs text-white sm:text-sm">
      {/* Subtle moving sheen — desktop only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-cyan-light/[0.06] to-transparent lg:block"
      />
      <div className="relative mx-auto flex max-w-7xl items-center justify-center gap-2">
        <Truck size={14} className="flex-shrink-0 text-cyan-light" strokeWidth={2.2} />
        <span className="truncate sm:whitespace-normal">
          <strong className="text-cyan-light">Free delivery</strong> on orders over{' '}
          <strong className="tabular-nums">$500</strong> in Harare
          <span className="mx-2 hidden text-white/30 sm:inline">·</span>
          <span className="hidden sm:inline">
            WhatsApp{' '}
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`}
              className="underline decoration-cyan-light/50 underline-offset-2 transition-colors hover:text-cyan-light hover:decoration-cyan-light tabular-nums"
              target="_blank"
              rel="noopener noreferrer"
            >
              +263 77 123 4567
            </a>
          </span>
        </span>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
        aria-label="Dismiss announcement"
      >
        <X size={14} />
      </button>
    </div>
  )
}
