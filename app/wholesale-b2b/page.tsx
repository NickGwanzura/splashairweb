import { Metadata } from 'next'
import { CheckCircle } from 'lucide-react'
import { WholesaleForm } from './WholesaleForm'

export const metadata: Metadata = {
  title: 'Wholesale & B2B',
  description: 'Exclusive wholesale pricing for contractors, retailers, and institutions. Apply for a Splash Air Zimbabwe trade account.',
}

const benefits = [
  'Discounted bulk pricing on all product lines',
  'Dedicated account manager',
  'Priority stock allocation',
  '30-day credit accounts available',
  'Technical training & support',
  'Co-branded marketing materials',
]

export default function WholesalePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Trade Partners</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Wholesale & B2B</h1>
          <p className="mt-3 text-zinc-400 max-w-xl">Exclusive pricing for contractors, retailers, developers, and institutions.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy mb-6">Why Open a Trade Account?</h2>
            <ul className="space-y-3 mb-8">
              {benefits.map(b => (
                <li key={b} className="flex items-start gap-3 text-gray-600">
                  <CheckCircle size={18} className="text-green-500 mt-0.5 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
            <div className="rounded-2xl bg-ice border border-gray-100 p-6">
              <p className="font-display font-bold text-navy mb-2">Already a trade partner?</p>
              <p className="text-sm text-gray-500 mb-4">WhatsApp your account manager directly for pricing and stock queries.</p>
              <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}?text=Hi%2C%20I%27m%20an%20existing%20trade%20customer.`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex">WhatsApp Trade Desk</a>
            </div>
          </div>
          <div id="apply">
            <h2 className="font-display text-2xl font-bold text-navy mb-6">Apply for a Trade Account</h2>
            <WholesaleForm />
          </div>
        </div>
      </div>
    </div>
  )
}
