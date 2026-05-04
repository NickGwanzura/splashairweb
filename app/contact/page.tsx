import { Metadata } from 'next'
import { Phone, Mail, MapPin, MessageCircle, Clock, ArrowUpRight } from 'lucide-react'
import { ContactForm } from './ContactForm'
import { branches } from '@/data/branches'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Splash Air Zimbabwe. Phone, WhatsApp, email, or visit a branch in Harare, Bulawayo, Mutare or Gweru.',
}

const contactItems = [
  { icon: Phone, label: 'Phone', value: '+263 78 123 4567', href: 'tel:+2637XXXXXXXX' },
  { icon: Mail, label: 'Email', value: 'info@splashair.co.zw', href: 'mailto:info@splashair.co.zw' },
  { icon: MapPin, label: 'Main Office', value: '661 Lorraine Drive, Harare', href: undefined },
  { icon: Clock, label: 'Trading Hours', value: 'Mon–Fri: 8am–5pm  ·  Sat: 8am–1pm', href: undefined },
] as const

export default function ContactPage() {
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
          <p className="section-eyebrow">Get in Touch</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
            Talk to{' '}
            <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
              Splash Air
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            We&apos;re here to help. Chat with us on WhatsApp for the fastest response — typically within minutes during trading hours.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Left column: details */}
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold text-navy">Contact Details</h2>
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {contactItems.map(({ icon: Icon, label, value, href }) => {
                const Wrapper = href ? 'a' : 'div'
                return (
                  <Wrapper
                    key={label}
                    {...(href ? { href } : {})}
                    className="group relative flex items-start gap-3 overflow-hidden rounded-xl border border-cyan-light/15 bg-gradient-to-b from-ice/60 to-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-light/40 hover:shadow-[0_10px_24px_-12px_rgba(0,168,212,0.4)]"
                  >
                    <span aria-hidden className="absolute inset-x-0 top-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-cyan-light to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-cyan-light/30 shadow-[0_4px_12px_-4px_rgba(0,168,212,0.25)]">
                      <Icon size={18} className="text-cyan-DEFAULT" strokeWidth={2.2} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">{label}</p>
                      <p className="text-sm font-semibold text-navy">{value}</p>
                    </div>
                    {href && (
                      <ArrowUpRight
                        size={16}
                        className="absolute right-3 top-3 text-gray-300 transition-all duration-200 group-hover:text-cyan-DEFAULT group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    )}
                  </Wrapper>
                )
              })}
            </div>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mb-10 inline-flex w-full justify-center gap-2"
            >
              <MessageCircle size={20} />
              WhatsApp Us Now
            </a>

            <div>
              <p className="mb-3 font-display text-base font-bold text-navy">All Branches</p>
              <div className="space-y-2">
                {branches.map(b => (
                  <div
                    key={b.id}
                    className="group flex items-center justify-between rounded-lg border border-gray-100 bg-white px-4 py-3 transition-all duration-200 hover:-translate-y-px hover:border-cyan-light/40 hover:shadow-[0_6px_16px_-8px_rgba(0,168,212,0.3)]"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-navy">{b.name}</p>
                      <p className="truncate text-xs text-gray-500 tabular-nums">{b.phone}</p>
                    </div>
                    <a
                      href={`tel:${b.phone}`}
                      className="ml-3 flex-shrink-0 rounded-full border border-cyan-light/30 bg-cyan-pale/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-DEFAULT transition-all duration-200 hover:border-cyan-light hover:bg-cyan-light hover:text-navy"
                    >
                      Call
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: form */}
          <div>
            <h2 className="mb-6 font-display text-2xl font-bold text-navy">Send a Message</h2>
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-card sm:p-7">
              <ContactForm branches={branches.map(b => b.name)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
