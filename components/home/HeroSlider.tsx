'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const slides = [
  {
    id: 1,
    headline: 'Cooling Zimbabwe,\nOne Room at a Time',
    sub: 'Premium inverter ACs from $499',
    cta: { label: 'Shop Residential', href: '/air-conditioning/residential' },
    bg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 2,
    headline: 'Built for the\nZimbabwean Climate',
    sub: 'Solar-compatible, load-shedding ready',
    cta: { label: 'Shop Inverter AC', href: '/air-conditioning/residential' },
    bg: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 3,
    headline: 'Spares & Parts.\nAlways in Stock.',
    sub: 'Compressors, refrigerants, tools & more',
    cta: { label: 'Shop Spares', href: '/spares-parts' },
    bg: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 4,
    headline: 'Effortless Cooling\nfor Your Business',
    sub: 'Commercial HVAC solutions',
    cta: { label: 'Shop Commercial', href: '/air-conditioning/commercial' },
    bg: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=80',
  },
  {
    id: 5,
    headline: 'Certified Installers\nAcross Zimbabwe',
    sub: 'Harare · Bulawayo · Mutare · Gweru',
    cta: { label: 'Find an Installer', href: '/contractors' },
    bg: 'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?auto=format&fit=crop&w=1920&q=80',
  },
]

const AUTOPLAY_MS = 6000

export function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), [])
  const prev = useCallback(() => setCurrent(c => (c - 1 + slides.length) % slides.length), [])

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [next, paused, current])

  // Mobile swipe
  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 50) (dx < 0 ? next() : prev())
    touchStartX.current = null
  }

  return (
    <div
      className="relative h-[80vh] min-h-[520px] max-h-[860px] overflow-hidden bg-navy lg:h-[92vh] lg:max-h-[900px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
      aria-label="Splash Air featured promotions"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {/* Slow ken-burns on active image */}
          <motion.div
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: AUTOPLAY_MS / 1000 + 1, ease: 'linear' }}
            className="absolute inset-0"
          >
            <Image
              src={slides[current].bg}
              alt={slides[current].headline}
              fill
              className="object-cover"
              priority={current === 0}
              sizes="100vw"
            />
          </motion.div>
          {/* Layered gradient: deeper at left, fades right; vignette top + bottom */}
          <div className="absolute inset-0 bg-hero-gradient" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle ambient orb (desktop only — adds depth without distracting on mobile) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[10%] hidden h-[60%] w-[60%] rounded-full bg-cyan-DEFAULT/10 blur-3xl lg:block"
      />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`text-${current}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              className="max-w-2xl"
            >
              {/* Eyebrow line for slide framing */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-light backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-light shadow-[0_0_8px_rgba(0,197,239,0.9)]" />
                Splash Air Zimbabwe
              </div>
              <h1 className="font-display text-[clamp(2rem,7vw,4.75rem)] font-black leading-[1.05] tracking-tight text-white whitespace-pre-line">
                {slides[current].headline}
              </h1>
              <p className="mt-4 max-w-xl text-base text-zinc-200/95 sm:text-lg lg:text-xl">{slides[current].sub}</p>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Link href={slides[current].cta.href} className="btn-primary text-base px-7 py-3.5 w-full sm:w-auto">
                  {slides[current].cta.label}
                </Link>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}?text=Hi%20Splash%20Air%2C%20I%27d%20like%20a%20quote`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline text-base px-7 py-3.5 w-full sm:w-auto"
                >
                  Get a Quote
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Arrows — desktop only, refined */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-cyan-light/60 hover:bg-white/20 hover:text-cyan-light md:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} strokeWidth={2.4} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-cyan-light/60 hover:bg-white/20 hover:text-cyan-light md:flex"
        aria-label="Next slide"
      >
        <ChevronRight size={20} strokeWidth={2.4} />
      </button>

      {/* Bottom controls cluster */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4 sm:bottom-8">
        {/* Slide counter */}
        <div className="hidden font-display text-xs font-semibold uppercase tracking-[0.2em] text-white/70 sm:block tabular-nums">
          <span className="text-white">{String(current + 1).padStart(2, '0')}</span>
          <span className="mx-2 text-white/30">/</span>
          <span>{String(slides.length).padStart(2, '0')}</span>
        </div>
        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`group relative flex h-2.5 items-center transition-all ${i === current ? 'w-9' : 'w-2.5'}`}
              aria-label={`Go to slide ${i + 1}`}
            >
              <span className={`absolute inset-0 rounded-full transition-colors ${i === current ? 'bg-white/25' : 'bg-white/30 group-hover:bg-white/60'}`} />
              {/* Animated progress fill on the active dot */}
              {i === current && !paused && (
                <motion.span
                  key={`fill-${current}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-cyan-light"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                />
              )}
              {i === current && paused && (
                <span className="absolute inset-0 rounded-full bg-cyan-light" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll hint (desktop, very subtle) */}
      <div aria-hidden className="absolute bottom-6 right-6 z-20 hidden lg:block">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
          <span>Scroll</span>
          <span className="relative block h-7 w-4 rounded-full border border-white/30">
            <motion.span
              className="absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-white/70"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </span>
        </div>
      </div>
    </div>
  )
}
