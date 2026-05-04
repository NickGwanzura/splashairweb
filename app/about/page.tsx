import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SectionHeading } from '@/components/ui/SectionHeading'

export const metadata: Metadata = {
  title: 'About Us',
  description: "Learn about Splash Air Zimbabwe — Zimbabwe's trusted HVAC distributor since 2014.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Who We Are</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">About Splash Air Zimbabwe</h1>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 mb-20">
          <div>
            <SectionHeading eyebrow="Our Story" title="Built in Zimbabwe, For Zimbabwe" className="mb-5" />
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>Since 2014, Splash Air Zimbabwe has been the country&apos;s trusted name in air conditioning, refrigeration, and HVAC solutions. What began as a small Harare-based operation has grown into a nationwide distributor with 5 branches, 50+ certified technicians, and thousands of satisfied customers.</p>
              <p>We understand the Zimbabwean environment — the hot summers, the load shedding challenges, the need for products that are reliable, energy-efficient, and supported by people who know what they&apos;re doing. That&apos;s why every product we stock is carefully selected for performance in our climate.</p>
              <p>We supply homeowners, hotels, hospitals, government institutions, contractors, and retailers — making us one of the most comprehensive HVAC businesses in Zimbabwe.</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
            <Image src="/images/about-team.jpg" alt="Splash Air Zimbabwe team" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
        <div className="mb-20">
          <SectionHeading eyebrow="What Drives Us" title="Our Values" centered className="mb-10" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Quality First', desc: 'We only stock products that meet international standards and perform reliably in the Zimbabwean climate.', emoji: '🏆' },
              { title: 'Expert Knowledge', desc: 'Our team includes qualified HVAC/R engineers and certified installation technicians.', emoji: '🎓' },
              { title: 'Customer-Centric', desc: "From your first enquiry to after-sales service, we're with you every step. WhatsApp us any time.", emoji: '💬' },
              { title: 'Zimbabwe Proud', desc: 'We hire locally, train locally, and reinvest in Zimbabwean communities and contractors.', emoji: '🇿🇼' },
            ].map(v => (
              <div key={v.title} className="rounded-2xl bg-ice border border-gray-100 p-6 text-center">
                <div className="text-4xl mb-4">{v.emoji}</div>
                <h3 className="font-display font-bold text-navy mb-2">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-navy p-10 text-center">
          <h3 className="font-display text-2xl font-bold text-white mb-3">Ready to work with us?</h3>
          <p className="text-zinc-400 mb-6">Whether you&apos;re a homeowner, contractor, or business — we have a solution for you.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact" className="btn-primary">Contact Us</Link>
            <Link href="/wholesale-b2b" className="btn-outline">Wholesale & B2B</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
