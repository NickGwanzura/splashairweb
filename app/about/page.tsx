import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Award, GraduationCap, MessageSquareHeart, Flag, ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'About Us',
  description: "Learn about Splash Air Zimbabwe — Zimbabwe's trusted HVAC distributor since 2014.",
}

const values = [
  { title: 'Quality First', desc: 'We only stock products that meet international standards and perform reliably in the Zimbabwean climate.', Icon: Award },
  { title: 'Expert Knowledge', desc: 'Our team includes qualified HVAC/R engineers and certified installation technicians.', Icon: GraduationCap },
  { title: 'Customer-Centric', desc: "From your first enquiry to after-sales service, we're with you every step. WhatsApp us any time.", Icon: MessageSquareHeart },
  { title: 'Zimbabwe Proud', desc: 'We hire locally, train locally, and reinvest in Zimbabwean communities and contractors.', Icon: Flag },
]

export default function AboutPage() {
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
          <p className="section-eyebrow">Who We Are</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
            About{' '}
            <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
              Splash Air
            </span>{' '}
            Zimbabwe
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
        {/* Story */}
        <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <SectionHeading eyebrow="Our Story" title="Built in Zimbabwe, For Zimbabwe" className="mb-5" />
            <div className="space-y-4 leading-relaxed text-gray-600">
              <p>
                Since 2014, Splash Air Zimbabwe has been the country&apos;s trusted name in air conditioning, refrigeration, and HVAC solutions. What began as a small Harare-based operation has grown into a nationwide distributor with{' '}
                <strong className="text-navy tabular-nums">5</strong> branches,{' '}
                <strong className="text-navy tabular-nums">50+</strong> certified technicians, and thousands of satisfied customers.
              </p>
              <p>
                We understand the Zimbabwean environment — the hot summers, the load shedding challenges, the need for products that are reliable, energy-efficient, and supported by people who know what they&apos;re doing. That&apos;s why every product we stock is carefully selected for performance in our climate.
              </p>
              <p>
                We supply homeowners, hotels, hospitals, government institutions, contractors, and retailers — making us one of the most comprehensive HVAC businesses in Zimbabwe.
              </p>
            </div>
          </div>
          <div className="group relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100 shadow-[0_30px_60px_-20px_rgba(11,31,58,0.35)] ring-1 ring-black/5">
              <Image
                src="/images/about-team.jpg"
                alt="Splash Air Zimbabwe team"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
            </div>
            <div aria-hidden className="absolute -bottom-3 -right-3 hidden h-full w-full rounded-2xl border border-cyan-light/40 lg:block lg:-z-10" />
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <SectionHeading eyebrow="What Drives Us" title="Our Values" centered className="mb-10" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, desc, Icon }) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-cyan-light/15 bg-gradient-to-b from-ice/60 to-white p-6 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-light/40 hover:shadow-[0_14px_28px_-12px_rgba(0,168,212,0.4)]"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-center scale-x-0 bg-gradient-to-r from-transparent via-cyan-light to-transparent transition-transform duration-300 group-hover:scale-x-100" />
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white ring-1 ring-cyan-light/30 shadow-[0_4px_14px_-4px_rgba(0,168,212,0.3)] transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_8px_22px_-6px_rgba(0,168,212,0.5)]">
                  <Icon size={22} className="text-cyan-DEFAULT" strokeWidth={2.2} />
                </div>
                <h3 className="mb-2 font-display font-bold text-navy">{title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="relative overflow-hidden rounded-2xl bg-navy p-8 text-center sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-cyan-DEFAULT/15 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-brand/25 blur-3xl" />
          <div className="relative">
            <h3 className="mb-3 font-display text-2xl font-bold text-white md:text-3xl">
              Ready to work with us?
            </h3>
            <p className="mx-auto mb-7 max-w-md text-zinc-300">
              Whether you&apos;re a homeowner, contractor, or business — we have a solution for you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-primary group/btn inline-flex gap-2">
                Contact Us
                <ArrowRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-0.5" />
              </Link>
              <Link href="/wholesale-b2b" className="btn-outline">
                Wholesale &amp; B2B
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
