import { MapPin, Phone, MessageCircle, Clock, ExternalLink } from 'lucide-react'
import { Branch } from '@/types/branch'
import { cn } from '@/lib/utils'

interface BranchCardProps {
  branch: Branch
  className?: string
}

export function BranchCard({ branch, className }: BranchCardProps) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover',
        className
      )}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-cyan-light to-cyan-DEFAULT transition-transform duration-300 group-hover:scale-x-100" />

      <div className="mb-4">
        <h3 className="font-display text-xl font-bold text-navy">{branch.name}</h3>
        <div className="mt-2 flex items-start gap-2 text-sm text-gray-500">
          <MapPin size={16} className="mt-0.5 flex-shrink-0 text-cyan-light" strokeWidth={2.2} />
          <span>{branch.address}</span>
        </div>
      </div>

      <div className="space-y-2.5 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Phone size={15} className="flex-shrink-0 text-cyan-light" strokeWidth={2.2} />
          <a href={`tel:${branch.phone}`} className="tabular-nums transition-colors hover:text-navy">{branch.phone}</a>
        </div>
        <div className="flex items-center gap-2">
          <MessageCircle size={15} className="flex-shrink-0 text-green-500" strokeWidth={2.2} />
          <a
            href={`https://wa.me/${branch.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-green-600"
          >
            WhatsApp
          </a>
        </div>
        <div className="flex items-start gap-2">
          <Clock size={15} className="mt-0.5 flex-shrink-0 text-cyan-light" strokeWidth={2.2} />
          <span>{branch.hours}</span>
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-400">Services</p>
        <div className="flex flex-wrap gap-1.5">
          {branch.services.map(s => (
            <span
              key={s}
              className="rounded-full bg-ice px-2.5 py-0.5 text-xs font-medium text-navy ring-1 ring-inset ring-cyan-light/20"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        <a
          href={`tel:${branch.phone}`}
          className="flex-1 rounded-lg border border-navy/80 bg-white py-2.5 text-center text-sm font-semibold text-navy transition-all duration-200 hover:border-navy hover:bg-navy hover:text-white active:scale-[0.97]"
        >
          Call Now
        </a>
        <a
          href={branch.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/dir flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-cyan-light py-2.5 text-center text-sm font-semibold text-navy shadow-[0_4px_12px_-4px_rgba(0,197,239,0.5)] transition-all duration-200 hover:-translate-y-px hover:shadow-[0_8px_20px_-6px_rgba(0,197,239,0.65)] active:scale-[0.97]"
        >
          <ExternalLink size={14} strokeWidth={2.4} />
          Get Directions
        </a>
      </div>
    </div>
  )
}
