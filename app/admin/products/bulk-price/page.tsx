import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { BulkPriceForm } from './BulkPriceForm'

export const dynamic = 'force-dynamic'

export default function BulkPricePage() {
  return (
    <div className="space-y-5">
      <Link href="/admin/products" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-navy">
        <ArrowLeft size={14} /> Back to products
      </Link>
      <div>
        <h1 className="font-display text-2xl font-bold text-navy">Bulk price update</h1>
        <p className="text-sm text-gray-500">Apply a percentage change or set a flat price across a brand or category.</p>
      </div>
      <BulkPriceForm />
    </div>
  )
}
