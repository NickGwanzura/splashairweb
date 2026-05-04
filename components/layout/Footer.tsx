import Link from 'next/link'
import { MessageCircle, Share2, Heart, Link2, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
  shop: [
    { label: 'Residential AC', href: '/air-conditioning/residential' },
    { label: 'Commercial AC', href: '/air-conditioning/commercial' },
    { label: 'Refrigeration', href: '/refrigeration' },
    { label: 'Spares & Parts', href: '/spares-parts' },
    { label: 'Shop by Room Size', href: '/air-conditioning/by-room-size' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Branches', href: '/branches' },
    { label: 'Contractors', href: '/contractors' },
    { label: 'Wholesale & B2B', href: '/wholesale-b2b' },
    { label: 'News & Blog', href: '/news' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'Contact', href: '/contact' },
  ],
  policies: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Delivery Policy', href: '#' },
    { label: 'Warranty Policy', href: '#' },
    { label: 'Returns & Refunds', href: '#' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Newsletter strip */}
      <div className="relative overflow-hidden border-b border-white/10 bg-navy-mid">
        <div aria-hidden className="pointer-events-none absolute -right-24 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full bg-cyan-DEFAULT/10 blur-3xl lg:block" />
        <div className="relative mx-auto max-w-7xl px-4 py-8 lg:px-6">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Get <span className="text-cyan-light tabular-nums">10%</span> off your first order
              </h3>
              <p className="text-sm text-zinc-400">Join our newsletter for exclusive deals and product updates.</p>
            </div>
            <form className="flex w-full max-w-sm gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-zinc-500 transition-all duration-200 focus:border-cyan-light focus:bg-white/10 focus:outline-none focus:shadow-[0_0_0_3px_rgba(0,197,239,0.25)]"
              />
              <button
                type="submit"
                className="whitespace-nowrap rounded-lg bg-cyan-light px-4 py-2.5 text-sm font-bold text-navy shadow-[0_4px_14px_-2px_rgba(0,197,239,0.45)] transition-all duration-200 hover:-translate-y-px hover:bg-white hover:shadow-[0_10px_30px_-6px_rgba(0,197,239,0.6)] active:translate-y-0 active:scale-[0.98]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col leading-none mb-4">
              <span className="font-display text-2xl font-black text-white">
                SPLASH <span className="text-cyan-light">AIR</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400">Zimbabwe</span>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed mb-5">
              Zimbabwe&apos;s trusted HVAC distributor, installer, and spare parts supplier. Cooling homes and businesses across Harare, Bulawayo, Mutare and beyond.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-zinc-400 hover:bg-cyan-light hover:text-navy transition-all"><Share2 size={16} /></a>
              <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-zinc-400 hover:bg-cyan-light hover:text-navy transition-all"><Heart size={16} /></a>
              <a href="#" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-zinc-400 hover:bg-cyan-light hover:text-navy transition-all"><Link2 size={16} /></a>
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`}
                aria-label="WhatsApp"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-zinc-400 hover:bg-green-500 hover:text-white transition-all"
              ><MessageCircle size={16} /></a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-display font-bold text-white mb-4 uppercase tracking-wide text-sm">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-zinc-400 hover:text-cyan-light transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold text-white mb-4 uppercase tracking-wide text-sm">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map(l => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-zinc-400 hover:text-cyan-light transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white mb-4 uppercase tracking-wide text-sm">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-zinc-400">
                <Phone size={15} className="mt-0.5 text-cyan-light flex-shrink-0" />
                <div>
                  <a href="tel:+2637XXXXXXXX" className="hover:text-cyan-light transition-colors block">+263 78 123 4567</a>
                  <a href="tel:+2637XXXXXXXX" className="hover:text-cyan-light transition-colors block">+263 77 123 4567</a>
                </div>
              </li>
              <li className="flex items-center gap-2 text-sm text-zinc-400">
                <Mail size={15} className="text-cyan-light flex-shrink-0" />
                <a href="mailto:info@splashair.co.zw" className="hover:text-cyan-light transition-colors">info@splashair.co.zw</a>
              </li>
              <li className="flex items-start gap-2 text-sm text-zinc-400">
                <MapPin size={15} className="mt-0.5 text-cyan-light flex-shrink-0" />
                <span>661 Lorraine Drive, Harare, Zimbabwe</span>
              </li>
            </ul>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 lg:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} Splash Air Zimbabwe. All rights reserved.</span>
          <div className="flex gap-4">
            {footerLinks.policies.slice(0, 3).map(l => (
              <Link key={l.label} href={l.href} className="hover:text-zinc-300 transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
