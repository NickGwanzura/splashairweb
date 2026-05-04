'use client'

import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown, MessageCircle, HelpCircle } from 'lucide-react'

const faqs = [
  { q: 'Do you offer installation services?', a: 'Yes. We have a nationwide network of certified HVAC/R technicians who can install any unit we supply. Installation is quoted separately — contact us or WhatsApp for a site visit.' },
  { q: 'Do you offer warranties on your products?', a: 'All products come with manufacturer warranties. Residential units typically carry 3-year parts & labour and 5–10 year compressor warranties. Commercial units are 2 years. We also offer extended service plans.' },
  { q: 'Can I run an inverter AC on solar power?', a: 'Yes — inverter ACs are designed to work efficiently at variable voltages, making them ideal for solar and hybrid inverter setups common in Zimbabwe. We recommend sizing your solar system correctly and can advise on this.' },
  { q: 'Do you deliver outside Harare?', a: 'Yes. We deliver to Bulawayo, Mutare, Gweru, and other major centres. Freight charges apply. Our Bulawayo, Mutare and Gweru branches can also hold stock for collection.' },
  { q: 'How do I know which BTU size I need?', a: 'A rough guide: 9,000 BTU for up to 18m², 12,000 BTU for 19–27m², 18,000 BTU for 28–36m², 24,000 BTU for 37–50m². WhatsApp us your room dimensions and we will advise the correct unit.' },
  { q: 'Do you sell spare parts?', a: 'Yes — we stock one of the largest HVAC/R spare parts ranges in Zimbabwe. Compressors, refrigerant gases, copper fittings, tools, fan motors, thermostats, and more. Visit our Msasa branch or shop online.' },
  { q: 'What payment methods do you accept?', a: 'We accept USD cash, bank transfer (USD), and mobile money (Ecocash/InnBucks). For trade accounts, 30-day credit terms are available on application.' },
  { q: 'Do you offer service & repair?', a: 'Yes. Our technicians service and repair all major brands. For repairs, WhatsApp us the brand, model, and fault description and we will advise on parts availability and cost.' },
]

export default function FAQsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative overflow-hidden bg-navy py-16 lg:py-24">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-0 hidden h-96 w-96 rounded-full bg-cyan-DEFAULT/15 blur-3xl lg:block" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 hidden h-96 w-96 rounded-full bg-brand/25 blur-3xl lg:block" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
          <p className="section-eyebrow">Got Questions?</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
              Questions
            </span>
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-6 lg:py-16">
        <Accordion.Root type="multiple" className="space-y-3">
          {faqs.map((faq, i) => (
            <Accordion.Item
              key={i}
              value={`faq-${i}`}
              className="group/item overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all duration-300 data-[state=open]:border-cyan-light/40 data-[state=open]:shadow-[0_14px_30px_-14px_rgba(0,168,212,0.35)]"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group/trigger flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-ice/40 sm:px-6">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-cyan-pale font-display text-xs font-bold text-cyan-DEFAULT tabular-nums ring-1 ring-cyan-light/30 transition-all duration-200 group-data-[state=open]/item:bg-cyan-light group-data-[state=open]/item:text-navy group-data-[state=open]/item:shadow-[0_4px_12px_-4px_rgba(0,197,239,0.55)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display text-base font-bold leading-snug text-navy sm:text-lg">
                      {faq.q}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-cyan-DEFAULT transition-all duration-300 group-data-[state=open]/item:rotate-180 group-data-[state=open]/item:bg-cyan-pale">
                    <ChevronDown size={18} strokeWidth={2.4} />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden text-sm leading-relaxed text-gray-600 data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                <div className="px-5 pb-5 pl-[3.5rem] sm:px-6 sm:pl-[4rem]">{faq.a}</div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>

        {/* CTA */}
        <div className="relative mt-12 overflow-hidden rounded-2xl bg-navy p-8 text-center sm:p-10">
          <div aria-hidden className="pointer-events-none absolute -left-20 top-1/2 h-60 w-60 -translate-y-1/2 rounded-full bg-cyan-DEFAULT/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 h-60 w-60 -translate-y-1/2 rounded-full bg-brand/20 blur-3xl" />
          <div className="relative">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 backdrop-blur-md">
              <HelpCircle size={22} className="text-cyan-light" strokeWidth={2.2} />
            </div>
            <h3 className="mb-2 font-display text-xl font-bold text-white">Still have questions?</h3>
            <p className="mx-auto mb-5 max-w-sm text-sm text-zinc-300">
              WhatsApp us directly — we respond within minutes during business hours.
            </p>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
