import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = false,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && 'text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]',
            light ? 'text-cyan-light' : 'text-cyan-DEFAULT'
          )}
        >
          <span
            aria-hidden
            className={cn(
              'inline-block h-px w-6',
              light ? 'bg-cyan-light/70' : 'bg-cyan-DEFAULT/60'
            )}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-3xl font-extrabold leading-[1.1] tracking-tight md:text-4xl lg:text-[2.625rem]',
          light ? 'text-white' : 'text-navy'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-3 max-w-2xl text-base leading-relaxed',
            centered && 'mx-auto',
            light ? 'text-gray-300' : 'text-gray-500'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
