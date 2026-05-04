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
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Stay Informed</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">News & Guides</h1>
          <p className="mt-3 text-zinc-400 max-w-xl">HVAC tips, industry news, and product guides from the Splash Air team.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map(article => (
            <Link key={article.slug} href={`/news/${article.slug}`} className="group flex flex-col rounded-2xl border border-gray-100 bg-white overflow-hidden hover:shadow-md transition-shadow">
              <div className="relative aspect-video overflow-hidden bg-gray-100">
                <Image src={article.image} alt={article.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              </div>
              <div className="flex flex-col flex-1 p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="rounded-full bg-cyan-pale px-2.5 py-0.5 text-xs font-semibold text-cyan-DEFAULT">{article.category}</span>
                  <div className="flex items-center gap-1 text-xs text-gray-400"><Calendar size={12} />{new Date(article.date).toLocaleDateString('en-ZW', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                </div>
                <h3 className="font-display font-bold text-navy leading-snug mb-2 group-hover:text-brand transition-colors">{article.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 flex-1">{article.excerpt}</p>
                <span className="mt-4 text-xs font-semibold text-cyan-light flex items-center gap-1">Read More <ArrowRight size={12} /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
