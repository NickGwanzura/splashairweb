import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, MessageCircle, Sparkles } from 'lucide-react'

const articles: Record<string, { title: string; date: string; category: string; content: string }> = {
  'inverter-ac-guide-zimbabwe': {
    title: '5 Reasons to Switch to an Inverter AC in Zimbabwe',
    date: '2025-03-10',
    category: 'Guides',
    content: `With load shedding a daily reality across Zimbabwe, the choice of air conditioner has never been more important. Inverter technology has transformed what it means to stay cool — here are five compelling reasons to make the switch.

**1. Dramatically lower electricity consumption**
Inverter compressors adjust their speed to match the cooling demand rather than switching on and off at full power. This alone can reduce electricity consumption by 30–60% compared to a fixed-speed unit.

**2. Solar and inverter compatibility**
Because inverter ACs draw variable, lower wattage, they are far better suited to running off solar panels or battery inverters. A 12,000 BTU inverter AC can run on as little as 900W at steady state — well within the capacity of a 3kW solar system.

**3. Quieter operation**
Without the repeated start-stop cycling of conventional units, inverter ACs run almost silently at low speeds. Night-time comfort is significantly improved.

**4. Longer lifespan**
The reduced mechanical stress from soft-start and variable speed operation means inverter compressors last significantly longer — most carry 7–10 year compressor warranties.

**5. Better temperature control**
Inverter ACs maintain your target temperature to within ±0.5°C rather than swinging 2–3°C above and below the set point. The result is consistent comfort, not cycles of too-hot and too-cold.

If you'd like advice on the best inverter AC for your space, WhatsApp us and we'll help you choose.`
  },
  'solar-compatible-ac-harare': {
    title: 'Running Your AC on Solar: A Zimbabwe Guide',
    date: '2025-02-18',
    category: 'Solar & Energy',
    content: `More Zimbabwean homes and businesses are installing solar power systems, and a natural question follows: can I run my air conditioner on solar? The short answer is yes — if you choose the right AC and size your solar system correctly.

**What size solar system do you need?**
A 12,000 BTU inverter split unit draws approximately 1,000–1,200W at startup and 600–900W at steady operation. For a system that can run the AC for 8 hours per day, you typically need 3–4kW of solar panels and a battery bank of 5–10kWh.

**Inverter vs fixed-speed**
Fixed-speed ACs draw a constant, high wattage and have surge currents 3–5x higher at startup. This makes them poorly suited to solar. Inverter ACs start softly and run at variable, lower wattages — making them the only sensible choice for solar applications.

**Practical tips**
- Run the AC during peak solar hours (9am–3pm) to use direct solar power rather than batteries.
- Pre-cool your space before ZESA outages.
- Size your inverter for at least 2x the AC's rated wattage to handle startup surge.

For advice on pairing a specific AC model with your solar setup, contact our technical team.`
  },
}

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return Object.keys(articles).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = articles[params.slug]
  if (!article) return { title: 'Article Not Found' }
  return { title: article.title, description: article.content.slice(0, 160) }
}

export default function NewsArticlePage({ params }: Props) {
  const article = articles[params.slug]
  if (!article) notFound()

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative overflow-hidden bg-navy px-4 py-12 lg:py-16">
        <div aria-hidden className="pointer-events-none absolute -left-32 top-0 hidden h-96 w-96 rounded-full bg-cyan-DEFAULT/15 blur-3xl lg:block" />
        <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 hidden h-96 w-96 rounded-full bg-brand/25 blur-3xl lg:block" />
        <div className="relative mx-auto max-w-3xl">
          <Link
            href="/news"
            className="group/back mb-5 inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-cyan-light"
          >
            <ArrowLeft size={14} className="transition-transform duration-200 group-hover/back:-translate-x-0.5" />
            Back to News
          </Link>
          <span className="mb-4 inline-flex items-center rounded-full border border-cyan-light/30 bg-cyan-light/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-light backdrop-blur-sm">
            {article.category}
          </span>
          <h1 className="font-display text-3xl font-black leading-[1.1] tracking-tight text-white md:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <div className="mt-5 flex items-center gap-2 text-sm text-zinc-400">
            <Calendar size={14} className="text-cyan-light" />
            <span className="tabular-nums">
              {new Date(article.date).toLocaleDateString('en-ZW', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-6 lg:py-16">
        <article className="prose prose-gray max-w-none prose-p:leading-relaxed prose-strong:text-navy">
          {article.content.split('\n\n').map((para, i) =>
            para.startsWith('**') ? (
              <h2
                key={i}
                className="mb-3 mt-8 font-display text-lg font-bold tracking-tight text-navy first:mt-0 sm:text-xl"
              >
                {para.replace(/\*\*/g, '')}
              </h2>
            ) : (
              <p key={i} className="mb-5 leading-relaxed text-gray-700">
                {para}
              </p>
            )
          )}
        </article>

        {/* CTA */}
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-cyan-light/15 bg-gradient-to-b from-ice/60 to-white p-6 text-center sm:p-8">
          <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-light/60 to-transparent" />
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white ring-1 ring-cyan-light/30 shadow-[0_4px_14px_-4px_rgba(0,168,212,0.3)]">
            <Sparkles size={20} className="text-cyan-DEFAULT" strokeWidth={2.2} />
          </div>
          <p className="mb-2 font-display text-lg font-bold text-navy">Need expert advice?</p>
          <p className="mx-auto mb-5 max-w-sm text-sm leading-relaxed text-gray-500">
            WhatsApp our team for personalised recommendations on the right setup for your space.
          </p>
          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex"
          >
            <MessageCircle size={18} />
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  )
}
