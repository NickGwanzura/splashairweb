import { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contractors & Installers',
  description: 'Find certified HVAC/R installers in Zimbabwe, or apply to join the Splash Air contractor network.',
}

export default function ContractorsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-navy py-16 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="section-eyebrow mb-2">Installation Network</p>
          <h1 className="font-display text-4xl font-black text-white md:text-5xl">Contractors & Installers</h1>
          <p className="mt-3 text-zinc-400 max-w-xl">Find a certified installer near you, or join our growing contractor network.</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div id="find">
            <h2 className="font-display text-2xl font-bold text-navy mb-4">Find an Installer</h2>
            <p className="text-gray-600 mb-5">Need a certified technician to install your air conditioner or refrigeration unit? WhatsApp us your location and we&apos;ll connect you with the nearest certified installer.</p>
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}?text=Hi%20Splash%20Air%2C%20I%20need%20a%20certified%20installer%20in%20my%20area.%20My%20location%20is%3A`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex mb-6">Find an Installer via WhatsApp</a>
            <div className="rounded-2xl bg-ice border border-gray-100 p-6">
              <h3 className="font-display font-bold text-navy mb-3">Coverage Areas</h3>
              <div className="grid grid-cols-2 gap-2">
                {['Harare & surrounds', 'Bulawayo', 'Mutare', 'Gweru', 'Masvingo', 'Chinhoyi', 'Bindura', 'Kariba'].map(area => (
                  <div key={area} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div id="apply">
            <h2 className="font-display text-2xl font-bold text-navy mb-4">Become an Installer</h2>
            <p className="text-gray-600 mb-5">Are you a qualified HVAC/R technician or company looking to grow your business? Join the Splash Air certified installer network and get access to:</p>
            <ul className="space-y-2 mb-6">
              {['Priority referrals from Splash Air customers', 'Trade pricing on all products', 'Technical training & certification support', 'Co-branded installation materials', 'Dedicated support from our technical team'].map(b => (
                <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                  <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'}?text=Hi%20Splash%20Air%2C%20I%27d%20like%20to%20apply%20to%20join%20your%20certified%20installer%20network.`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex">Apply via WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  )
}
