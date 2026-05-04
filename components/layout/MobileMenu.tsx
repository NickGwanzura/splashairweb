'use client'

import { useState } from 'react'
import Link from 'next/link'
import { X, ChevronDown, ChevronRight, MessageCircle, Share2, Heart, Link2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { navigation } from '@/data/navigation'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [openSections, setOpenSections] = useState<string[]>([])

  const toggleSection = (label: string) => {
    setOpenSections(prev =>
      prev.includes(label) ? prev.filter(s => s !== label) : [...prev, label]
    )
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="fixed left-0 top-0 z-50 flex h-full w-full max-w-sm flex-col overflow-y-auto bg-navy shadow-[0_0_60px_-15px_rgba(0,0,0,0.6)]"
          >
            {/* Subtle ambient cyan glow at top — adds depth */}
            <div aria-hidden className="pointer-events-none absolute -top-32 -right-20 h-72 w-72 rounded-full bg-cyan-DEFAULT/10 blur-3xl" />

            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-light/40 to-transparent" />
              <div>
                <span className="font-display text-2xl font-black tracking-tight text-white">
                  SPLASH{' '}
                  <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
                    AIR
                  </span>
                </span>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">Zimbabwe</p>
              </div>
              <button
                onClick={onClose}
                className="flex h-11 w-11 items-center justify-center rounded-full text-white/70 transition-all duration-200 hover:bg-white/10 hover:text-white active:scale-95"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Nav Items */}
            <nav className="relative flex-1 px-3 py-4">
              {navigation.map(item => {
                const isOpen = openSections.includes(item.label)
                return (
                  <div key={item.label}>
                    {item.children ? (
                      <div>
                        <button
                          onClick={() => toggleSection(item.label)}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-3.5 text-left transition-all duration-200 active:scale-[0.99] ${
                            isOpen
                              ? 'bg-white/10 text-cyan-light'
                              : 'text-white hover:bg-white/5'
                          }`}
                          aria-expanded={isOpen}
                        >
                          <span className="font-display text-base font-semibold">{item.label}</span>
                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <ChevronDown size={16} className="text-cyan-light" strokeWidth={2.4} />
                          </motion.div>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="ml-3 mb-2 mt-1 space-y-0.5 border-l border-cyan-light/30 pl-4">
                                {item.children.map(child => (
                                  <Link
                                    key={child.label}
                                    href={child.href}
                                    onClick={onClose}
                                    className="group/sub flex items-center gap-2 rounded py-2.5 text-sm text-zinc-300 transition-colors hover:text-cyan-light"
                                  >
                                    <ChevronRight
                                      size={12}
                                      className="text-cyan-light/40 transition-all duration-200 group-hover/sub:translate-x-0.5 group-hover/sub:text-cyan-light"
                                    />
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block rounded-lg px-3 py-3.5 font-display text-base font-semibold text-white transition-all duration-200 hover:bg-white/5 hover:text-cyan-light active:scale-[0.99]"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                )
              })}
            </nav>

            {/* Footer socials */}
            <div className="border-t border-white/10 bg-gradient-to-b from-transparent to-navy-mid/40 px-5 py-5 safe-bottom">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp mb-4 w-full"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
              <div className="flex items-center justify-center gap-2">
                {[
                  { Icon: Share2, label: 'Facebook', cls: 'hover:text-cyan-light' },
                  { Icon: Heart, label: 'Instagram', cls: 'hover:text-cyan-light' },
                  { Icon: Link2, label: 'LinkedIn', cls: 'hover:text-cyan-light' },
                  { Icon: MessageCircle, label: 'WhatsApp', cls: 'hover:text-green-400' },
                ].map(({ Icon, label, cls }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className={`flex h-11 w-11 items-center justify-center rounded-full text-zinc-400 transition-all duration-200 hover:bg-white/10 ${cls}`}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
