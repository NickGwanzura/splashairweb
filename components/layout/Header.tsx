'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, MessageCircle, ShoppingBag, Menu, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { AnnouncementBar } from './AnnouncementBar'
import { MobileMenu } from './MobileMenu'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { useCart } from '@/components/cart/CartContext'
import { navigation } from '@/data/navigation'
import { cn } from '@/lib/utils'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const { totalItems, openCart } = useCart()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <AnnouncementBar />
      <header
        className={cn(
          'sticky top-0 z-30 w-full transition-all duration-300',
          scrolled
            ? 'bg-navy/85 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(11,31,58,0.5)] supports-[backdrop-filter]:bg-navy/75'
            : 'bg-navy/95 backdrop-blur-sm'
        )}
      >
        {/* Hairline accent that lights up when scrolled */}
        <div
          aria-hidden
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 h-px transition-opacity duration-300',
            scrolled
              ? 'opacity-100 bg-gradient-to-r from-transparent via-cyan-light/40 to-transparent'
              : 'opacity-0'
          )}
        />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="group flex flex-col leading-none transition-transform duration-200 hover:scale-[1.02]"
            aria-label="Splash Air Zimbabwe"
          >
            <span className="font-display text-2xl font-black tracking-tight text-white">
              SPLASH{' '}
              <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent transition-all group-hover:from-white group-hover:to-cyan-light">
                AIR
              </span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 transition-colors group-hover:text-cyan-light/80">
              Zimbabwe
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => setActiveDropdown(null)}>
            {navigation.slice(0, 6).map(item => {
              const isActive = activeDropdown === item.label
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      'group/nav relative flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors',
                      isActive ? 'text-cyan-light' : 'text-white/85 hover:text-white'
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        size={14}
                        className={cn(
                          'transition-all duration-200',
                          isActive ? 'rotate-180 opacity-100 text-cyan-light' : 'opacity-60'
                        )}
                      />
                    )}
                    {/* Hover ribbon */}
                    <span
                      aria-hidden
                      className={cn(
                        'pointer-events-none absolute inset-x-3 -bottom-px h-0.5 origin-left rounded-full bg-gradient-to-r from-cyan-light to-cyan-DEFAULT transition-transform duration-200 ease-out',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                      )}
                    />
                  </Link>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {item.children && isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full mt-2 w-60 origin-top overflow-hidden rounded-xl border border-gray-100 bg-white p-1.5 shadow-[0_20px_60px_-15px_rgba(11,31,58,0.35)] ring-1 ring-cyan-light/10"
                      >
                        {item.children.map(child => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setActiveDropdown(null)}
                            className="group/item flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-700 transition-all hover:bg-ice hover:text-navy"
                          >
                            <span>{child.label}</span>
                            <span className="translate-x-[-4px] text-cyan-DEFAULT opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100">
                              →
                            </span>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition-all duration-200 hover:scale-105 hover:bg-white/10 hover:text-green-400"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
            <button
              onClick={openCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition-all duration-200 hover:scale-105 hover:bg-white/10 hover:text-white"
              aria-label="Quote cart"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cyan-light px-1 text-[10px] font-bold text-navy shadow-[0_0_0_2px_rgba(11,31,58,1)] tabular-nums">
                  {totalItems}
                </span>
              )}
            </button>
            {/* Mobile hamburger — 44x44 touch target */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white active:scale-95"
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <CartDrawer />
    </>
  )
}
