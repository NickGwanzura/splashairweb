import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'News & Guides',
  description: 'HVAC tips, industry news, and product guides from Splash Air Zimbabwe.',
}

const articles = [
  { slug: 'inverter-ac-guide-zimbabwe', title: '5 Reasons to Switch to an Inverter AC in Zimbabwe', excerpt: "With load shedding a daily reality, inverter air conditioners are now essential. Here's everything you need to know.", category: 'Guides', date: '2025-03-10', image: '/images/news/inverter-guide.jpg' },
  { slug: 'solar-compatible-ac-harare', title: 'Running Your AC on Solar: A Zimbabwe Guide', excerpt: 'More Zimbabweans are pairing air conditioners with solar systems. We break down what you need, the costs, and the savings.', category: 'Solar & Energy', date: '2025-02-18', image: '/images/news/solar-ac.jpg' },
  { slug: 'refrigerant-gas-regulations-2025', title: 'New Refrigerant Regulations for 2025 — What You Need to Know', excerpt: "Global phase-outs of older refrigerants are accelerating. Here's how it affects Zimbabwean contractors.", category: 'Industry News', date: '2025-01-30', image: '/images/news/refrigerant-news.jpg' },
  { slug: 'choosing-commercial-hvac-zimbabwe', title: 'How to Choose the Right Commercial HVAC System', excerpt: 'Cassette, VRF, or floor-standing? We compare the options for offices, hotels, and retail spaces in Zimbabwe.', category: 'Guides', date: '2025-01-15', image: '/images/news/commercial-hvac.jpg' },
]

export default function NewsPage() {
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
          <p className="section-eyebrow">Stay Informed</p>
          <h1 className="mt-3 font-display text-4xl font-black leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
            News &amp;{' '}
            <span className="bg-gradient-to-r from-cyan-light to-cyan-DEFAULT bg-clip-text text-transparent">
              Guides
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            HVAC tips, industry news, and product guides from the Splash Air team.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map(article => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="relative aspect-video overflow-hidden bg-gray-100">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-DEFAULT backdrop-blur-md shadow-sm">
                  {article.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-center gap-1.5 text-xs text-gray-400">
                  <Calendar size={12} />
                  <span className="tabular-nums">
                    {new Date(article.date).toLocaleDateString('en-ZW', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                </div>
                <h3 className="mb-2 font-display text-base font-bold leading-snug text-navy transition-colors group-hover:text-brand">
                  {article.title}
                </h3>
                <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-gray-500">{article.excerpt}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-cyan-DEFAULT">
                  Read More
                  <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
