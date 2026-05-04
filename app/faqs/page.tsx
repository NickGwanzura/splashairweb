import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQs',
  description: 'Frequently asked questions about Splash Air Zimbabwe — AC installation, warranties, spares, delivery, and more.',
}

const faqs = [
  { q: 'Do you offer installation services?', a: 'Yes. We have a nationwide network of certified HVAC/R technicians who can install any unit we supply. Installation is quoted separately — contact us or WhatsApp for a site visit.' },
  { q: 'Do you offer warranties on your products?', a: 'All products come with manufacturer warranties. Residential units typically carry 3-year parts & labour and 5–10 year compressor warranties. Commercial units are 2 years. We also offer extended service plans.' },
  { q: 'Can I run an inverter AC on solar power?', a: 'Yes — inverter ACs are designed to work efficiently at variable voltages, making them ideal for solar and hybrid inverter setups common in Zimbabwe. We recommend sizing your solar system correctly and can advise on this.' },
  { q: 'Do you deliver outside Harare?', a: 'Yes. We deliver to Bulawayo, Mutare, Gweru, and other major centres. Freight charges apply. Our Bulawayo, Mutare and Gweru branches can also hold stock for collection.' },
  { q: 'How do I know which BTU size I need?', a: 'A rough guide: 9,000 BTU for up to 18m², 12,000 BTU for 19–27m², 18,000 BTU for 28–36m², 24,000 BTU for 37–50m². WhatsApp us your room dimensions and we will advise the correct unit.' },
  { q: 'Do you sell spare parts?', a: 'Yes — we stock one of the largest HVAC/R spare parts ranges in Zimbabwe. Compressors, refrigerant gases, copper fittings, tools, fan motors, thermostats, and more. Visit our Msasa branch or shop online.' },
  { q: 'What payment methods do you accept?', a: 'We accept USD cash, bank transfer (USD), and mobile money (Ecocash/InnBucks). For trade accounts, 30-day credit terms are available on application.' },
  { q: 'Do you offer service & repair?', a: 'Yes. Our technicians service and repair all major brands. For repairs, WhatsApp us the brand, model, and fault description and we will advise on parts availability and cost.' },
]

export default function FAQsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Got Questions?</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Frequently Asked Questions</h1>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-6">
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-2xl border border-gray-100 bg-white p-6">
              <h3 className="font-display font-bold text-navy mb-2">{faq.q}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-navy p-8 text-center">
          <h3 className="font-display text-xl font-bold text-white mb-3">Still have questions?</h3>
          <p className="text-zinc-400 mb-5 text-sm">WhatsApp us directly — we respond within minutes during business hours.</p>
          <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex">WhatsApp Us</a>
        </div>
      </div>
    </div>
  )
}
