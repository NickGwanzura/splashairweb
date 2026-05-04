'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Clock, ArrowRight } from 'lucide-react'
import { branches } from '@/data/branches'

export function BranchesCallout() {
  const [active, setActive] = useState<string | null>(null)
  const activeBranch = branches.find(b => b.id === active)

  return (
    <section className="relative overflow-hidden bg-navy py-16 lg:py-24">
      {/* Atmospheric glows */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-0 hidden h-96 w-96 rounded-full bg-cyan-DEFAULT/15 blur-3xl lg:block" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 hidden h-[26rem] w-[26rem] rounded-full bg-brand/25 blur-3xl lg:block" />

      <div className="relative mx-auto max-w-7xl px-4 text-center lg:px-6">
        <p className="section-eyebrow justify-center">Find Us Near You</p>
        <h2 className="mb-4 mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white md:text-4xl lg:text-[2.625rem]">
          Nationwide Coverage,{' '}
          <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
            Local Expertise
          </span>
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-zinc-400">
          <span className="tabular-nums">5</span> branches across Zimbabwe — stocked, staffed, and ready to serve.
        </p>
        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          {branches.map(branch => {
            const isActive = active === branch.id
            return (
              <button
                key={branch.id}
                onClick={() => setActive(isActive ? null : branch.id)}
                className={`group flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 sm:px-5 sm:py-2.5 ${
                  isActive
                    ? 'border-cyan-light bg-cyan-light text-navy shadow-[0_8px_22px_-6px_rgba(0,197,239,0.55)]'
                    : 'border-white/15 bg-white/5 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-cyan-light/50 hover:bg-white/10'
                }`}
                aria-expanded={isActive}
              >
                <MapPin size={14} strokeWidth={2.4} className={isActive ? '' : 'text-cyan-light'} />
                {branch.name}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeBranch && (
            <motion.div
              key={activeBranch.id}
              initial={{ opacity: 0, y: 12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mb-10 max-w-md overflow-hidden"
            >
              <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-6 text-left backdrop-blur-md shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-light/60 to-transparent" />
                <p className="mb-3 font-display text-lg font-bold text-white">{activeBranch.name}</p>
                <div className="space-y-2.5 text-sm text-zinc-300">
                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="mt-0.5 flex-shrink-0 text-cyan-light" />
                    <span>{activeBranch.address}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock size={15} className="mt-0.5 flex-shrink-0 text-cyan-light" />
                    <span>{activeBranch.hours}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone size={15} className="mt-0.5 flex-shrink-0 text-cyan-light" />
                    <a
                      href={`tel:${activeBranch.phone}`}
                      className="text-cyan-light underline-offset-2 hover:underline tabular-nums"
                    >
                      {activeBranch.phone}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div>
          <Link href="/branches" className="btn-primary group/btn inline-flex gap-2">
            View Our Branches
            <ArrowRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
