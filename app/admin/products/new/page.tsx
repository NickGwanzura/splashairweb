import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ProductForm } from '../ProductForm'

export const dynamic = 'force-dynamic'

export default function NewProductPage() {
  return (
    <div className="space-y-5">
      <Link href="/admin/products" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-navy">
        <ArrowLeft size={14} /> Back to products
      </Link>
      <h1 className="font-display text-2xl font-bold text-navy">New product</h1>
      <ProductForm mode="create" />
    </div>
  )
}
