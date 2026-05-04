import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar } from 'lucide-react'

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
      <div className="bg-navy py-12 px-4">
        <div className="mx-auto max-w-3xl">
          <Link href="/news" className="inline-flex items-center gap-1 text-zinc-400 hover:text-white text-sm mb-5 transition-colors">
            <ArrowLeft size={14} /> Back to News
          </Link>
          <span className="inline-block rounded-full bg-cyan-light/20 px-3 py-1 text-xs font-semibold text-cyan-light mb-3">{article.category}</span>
          <h1 className="font-display text-3xl font-black text-white md:text-4xl leading-tight">{article.title}</h1>
          <div className="flex items-center gap-2 mt-4 text-zinc-400 text-sm">
            <Calendar size={14} />
            {new Date(article.date).toLocaleDateString('en-ZW', { day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-6">
        <div className="prose prose-gray max-w-none">
          {article.content.split('\n\n').map((para, i) => (
            <p key={i} className={para.startsWith('**') ? 'font-bold text-navy' : 'text-gray-600 leading-relaxed mb-4'}>
              {para.replace(/\*\*/g, '')}
            </p>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-ice border border-gray-100 p-6 text-center">
          <p className="font-display font-bold text-navy mb-2">Need expert advice?</p>
          <p className="text-sm text-gray-500 mb-4">WhatsApp our team for personalised recommendations.</p>
          <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex">WhatsApp Us</a>
        </div>
      </div>
    </div>
  )
}
