import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { ProductForm } from '../ProductForm'

export const dynamic = 'force-dynamic'

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await prisma.product.findUnique({ where: { id } })
  if (!product) notFound()

  return (
    <div className="space-y-5">
      <Link href="/admin/products" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-navy">
        <ArrowLeft size={14} /> Back to products
      </Link>
      <div>
        <h1 className="font-display text-2xl font-bold text-navy">{product.name}</h1>
        <p className="text-sm text-gray-500 font-mono">{product.id}</p>
      </div>
      <ProductForm
        mode="edit"
        initial={{
          id: product.id,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          category: product.category,
          subCategory: product.subCategory,
          btu: product.btu,
          roomSizeMin: product.roomSizeMin,
          roomSizeMax: product.roomSizeMax,
          isInverter: product.isInverter,
          hasWifi: product.hasWifi,
          energyRating: product.energyRating,
          priceUSD: product.priceUSD,
          originalPriceUSD: product.originalPriceUSD,
          images: product.images,
          description: product.description,
          specs: product.specs as Record<string, string>,
          inStock: product.inStock,
          isFeatured: product.isFeatured,
          badge: product.badge,
        }}
      />
    </div>
  )
}
