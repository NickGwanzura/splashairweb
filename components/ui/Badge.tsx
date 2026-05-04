import { cn } from '@/lib/utils'

const badgeStyles: Record<string, string> = {
  'New': 'bg-gradient-to-r from-cyan-light to-cyan-DEFAULT text-navy ring-1 ring-inset ring-white/30 shadow-[0_2px_8px_-2px_rgba(0,197,239,0.5)]',
  'Sale': 'bg-gradient-to-r from-red-500 to-red-600 text-white ring-1 ring-inset ring-white/20 shadow-[0_2px_8px_-2px_rgba(239,68,68,0.5)]',
  'Solar Ready': 'bg-gradient-to-r from-green-500 to-green-600 text-white ring-1 ring-inset ring-white/20 shadow-[0_2px_8px_-2px_rgba(34,197,94,0.5)]',
  'Best Seller': 'bg-gradient-to-r from-brand to-brand-light text-white ring-1 ring-inset ring-white/20 shadow-[0_2px_8px_-2px_rgba(20,86,168,0.5)]',
  'default': 'bg-gray-100 text-gray-600 ring-1 ring-inset ring-gray-200',
}

export function Badge({ label, className }: { label: string; className?: string }) {
  const style = badgeStyles[label] ?? badgeStyles.default
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em]',
        style,
        className
      )}
    >
      {label}
    </span>
  )
}
