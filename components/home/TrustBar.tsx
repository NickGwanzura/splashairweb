import { Sun, Wrench, Package, MessageCircle } from 'lucide-react'

const badges = [
  { icon: Sun, label: 'Solar Ready', sub: 'Compatible with inverter setups' },
  { icon: Wrench, label: 'Certified Installers', sub: 'Nationwide network' },
  { icon: Package, label: 'Fast Delivery', sub: 'Harare same-day available' },
  { icon: MessageCircle, label: 'WhatsApp Support', sub: 'Instant quotes & advice' },
]

export function TrustBar() {
  return (
    <div className="relative border-b border-gray-100 bg-gradient-to-b from-ice via-ice to-white">
      {/* Subtle top hairline accent */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-light/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-5 lg:px-6 lg:py-6">
        <div className="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-4 md:gap-6">
          {badges.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="group flex items-center gap-3 transition-transform duration-200 md:hover:-translate-y-0.5"
            >
              <div className="relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-cyan-light/30 shadow-[0_4px_12px_-4px_rgba(0,168,212,0.25)] transition-all duration-200 group-hover:ring-cyan-light group-hover:shadow-[0_8px_20px_-6px_rgba(0,168,212,0.45)]">
                <span aria-hidden className="absolute inset-0 rounded-full bg-cyan-pale/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <Icon
                  size={20}
                  className="relative text-cyan-DEFAULT transition-transform duration-200 group-hover:scale-110"
                  strokeWidth={2.2}
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-navy">{label}</p>
                <p className="truncate text-xs text-gray-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
