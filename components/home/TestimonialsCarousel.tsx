'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    quote: "Splash Air installed a Midea 12,000 BTU inverter in our bedroom and the difference is unbelievable. Running on our solar setup during ZESA cuts — completely silent, ultra-cool. Best investment we made for our Borrowdale home.",
    name: 'Tendai Masimba',
    role: 'Homeowner',
    location: 'Borrowdale, Harare',
    rating: 5,
  },
  {
    id: 2,
    quote: "As a contractor, I buy all my spares from Splash Air Msasa. Stock is always available, prices are competitive, and their technical staff actually know their stuff. They're my first call for compressors and refrigerants.",
    name: 'Leonard Ncube',
    role: 'HVAC Contractor',
    location: 'Bulawayo',
    rating: 5,
  },
  {
    id: 3,
    quote: "We fitted out all 45 rooms in our lodge with LG cassette units from Splash Air. Professional installation, minimal disruption to guests, and 18 months later not a single call-back. Exceptional service.",
    name: 'Mrs. F. Chikura',
    role: 'Director',
    location: 'Victoria Falls Hospitality Group',
    rating: 5,
  },
]

const AUTOPLAY_MS = 7000

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)
  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    if (paused) return
    const t = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [paused, current])

  const t = testimonials[current]

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ice via-ice to-white py-16 lg:py-24">
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 hidden h-96 w-[40rem] -translate-x-1/2 rounded-full bg-cyan-pale/70 blur-3xl lg:block" />
      <div className="relative mx-auto max-w-5xl px-4 lg:px-6">
        <div className="mb-10 text-center">
          <p className="section-eyebrow justify-center">What Our Customers Say</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-navy md:text-4xl lg:text-[2.625rem]">
            Trusted Across Zimbabwe
          </h2>
        </div>
        <div
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Big background quote glyph */}
          <Quote
            aria-hidden
            className="pointer-events-none absolute -top-6 left-4 text-cyan-light/15 lg:-top-10 lg:left-8"
            size={120}
            strokeWidth={1.4}
          />

          <AnimatePresence mode="wait">
            <motion.article
              key={current}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-card md:p-12 ring-1 ring-cyan-light/[0.06]"
            >
              {/* Top accent */}
              <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-light/60 to-transparent" />

              <div className="mb-5 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={18} className="fill-amber-400 text-amber-400 drop-shadow-[0_2px_6px_rgba(251,191,36,0.4)]" />
                ))}
              </div>
              <p className="font-display text-lg font-medium leading-relaxed text-navy md:text-xl lg:text-2xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-7 flex items-center gap-4 border-t border-gray-100 pt-5">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-light to-cyan-DEFAULT font-display text-base font-black text-navy shadow-[0_6px_18px_-6px_rgba(0,168,212,0.55)]">
                  {t.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div className="min-w-0">
                  <p className="font-display font-bold text-navy">{t.name}</p>
                  <p className="text-sm text-gray-500">
                    {t.role} <span className="text-gray-300">·</span> {t.location}
                  </p>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-all duration-200 hover:scale-105 hover:border-cyan-light hover:text-cyan-DEFAULT hover:shadow-[0_6px_16px_-6px_rgba(0,168,212,0.45)]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} strokeWidth={2.4} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 ${i === current ? 'w-9 bg-gray-200' : 'w-2 bg-gray-200 hover:bg-gray-300'}`}
                  aria-label={`Testimonial ${i + 1}`}
                >
                  {i === current && !paused && (
                    <motion.span
                      key={`fill-${current}`}
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-light to-cyan-DEFAULT"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                    />
                  )}
                  {i === current && paused && (
                    <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-light to-cyan-DEFAULT" />
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 shadow-sm transition-all duration-200 hover:scale-105 hover:border-cyan-light hover:text-cyan-DEFAULT hover:shadow-[0_6px_16px_-6px_rgba(0,168,212,0.45)]"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
