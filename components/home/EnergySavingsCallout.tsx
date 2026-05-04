'use client'

import Link from 'next/link'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1500
    const step = (timestamp: number, startTime: number) => {
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(t => step(t, startTime))
    }
    requestAnimationFrame(t => step(t, t))
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export function EnergySavingsCallout() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
      {/* Atmospheric ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -left-32 top-1/3 h-[28rem] w-[28rem] rounded-full bg-cyan-DEFAULT/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-brand/30 blur-3xl" />
      {/* Subtle grid pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="section-eyebrow">Power Your Comfort, Not Your Bills</p>
            <h2 className="font-display text-3xl font-extrabold text-white md:text-4xl lg:text-5xl leading-[1.1] tracking-tight mt-2 mb-5">
              Inverter ACs — Built for{' '}
              <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
                Load Shedding
              </span>{' '}
              Zimbabwe
            </h2>
            <p className="text-zinc-300 leading-relaxed mb-8 max-w-xl">
              Modern inverter air conditioners use up to 60% less electricity than conventional units. Paired with solar or a backup inverter, they run on lower wattage — keeping you comfortable even during ZESA outages.
            </p>
            <Link href="/air-conditioning/residential" className="btn-primary group/btn inline-flex gap-2">
              Learn More
              <ArrowRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-0.5" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { target: 60, suffix: '%', label: 'Less power vs conventional' },
              { target: 5, suffix: '★', label: 'Energy rating' },
              { target: 10, suffix: 'yr', label: 'Compressor warranty' },
            ].map(({ target, suffix, label }) => (
              <div
                key={label}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-4 sm:p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-light/40 hover:from-white/[0.12] hover:shadow-[0_20px_40px_-20px_rgba(0,197,239,0.5)]"
              >
                {/* Top accent that lights up on hover */}
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-light/0 to-transparent transition-all duration-300 group-hover:via-cyan-light/80" />
                <p className="font-display text-2xl sm:text-3xl font-black text-cyan-light tabular-nums">
                  <CountUp target={target} suffix={suffix} />
                </p>
                <p className="mt-2 text-[11px] sm:text-xs text-zinc-400 leading-snug">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
