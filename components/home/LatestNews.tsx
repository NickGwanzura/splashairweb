import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Calendar } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

const articles = [
  {
    slug: 'inverter-ac-guide-zimbabwe',
    title: '5 Reasons to Switch to an Inverter AC in Zimbabwe',
    excerpt: "With load shedding a daily reality, inverter air conditioners are now essential — not a luxury. Here's everything you need to know.",
    category: 'Guides',
    date: '2025-03-10',
    image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'solar-compatible-ac-harare',
    title: 'Running Your AC on Solar: A Zimbabwe Guide',
    excerpt: 'More Zimbabweans are pairing air conditioners with solar systems. We break down what you need, the costs, and the savings.',
    category: 'Solar & Energy',
    date: '2025-02-18',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'refrigerant-gas-regulations-2025',
    title: 'New Refrigerant Regulations for 2025 — What You Need to Know',
    excerpt: "Global phase-outs of older refrigerants are accelerating. Here's how it affects Zimbabwean contractors and businesses.",
    category: 'Industry News',
    date: '2025-01-30',
    image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=80',
  },
]

export function LatestNews() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Stay Informed" title="Latest News & Guides" />
          <Link
            href="/news"
            className="group/all inline-flex items-center gap-1.5 self-start whitespace-nowrap rounded-full border border-cyan-light/30 bg-cyan-pale/40 px-4 py-2 text-sm font-semibold text-cyan-DEFAULT transition-all duration-200 hover:border-cyan-light hover:bg-cyan-light hover:text-navy hover:shadow-[0_8px_18px_-8px_rgba(0,168,212,0.55)] sm:self-auto"
          >
            All Articles
            <ArrowRight size={15} className="transition-transform duration-200 group-hover/all:translate-x-0.5" />
          </Link>
        </div>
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
    </section>
  )
}
