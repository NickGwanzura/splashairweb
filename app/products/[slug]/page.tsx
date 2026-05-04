import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MessageCircle, CheckCircle, XCircle } from 'lucide-react'
import { ProductGallery } from '@/components/products/ProductGallery'
import { ProductGrid } from '@/components/products/ProductGrid'
import { Badge } from '@/components/ui/Badge'
import { getProducts, getProductBySlug } from '@/lib/products'
import { products as seedProducts } from '@/data/products'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { formatUSD } from '@/lib/utils'
import { AddToCartButton } from './AddToCartButton'

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return seedProducts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) return { title: 'Product Not Found' }
  return { title: product.name, description: product.description }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProductBySlug(slug)
  if (!product) notFound()

  const all = await getProducts()
  const related = all.filter(p => p.slug !== product.slug && (p.brand === product.brand || p.category === product.category)).slice(0, 4)

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-ice border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 py-3 lg:px-6">
          <nav className="flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-navy">Home</Link>
            <span>/</span>
            <Link href="/air-conditioning" className="hover:text-navy capitalize">Products</Link>
            <span>/</span>
            <span className="text-navy truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <ProductGallery images={product.images} productName={product.name} />
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-bold text-zinc-400 uppercase tracking-wider">{product.brand}</span>
              {product.badge && <Badge label={product.badge} />}
            </div>
            <h1 className="font-display text-3xl font-black text-navy md:text-4xl leading-tight mb-4">{product.name}</h1>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-display text-4xl font-black text-navy">{formatUSD(product.priceUSD)}</span>
              {product.originalPriceUSD && <span className="text-xl text-zinc-400 line-through">{formatUSD(product.originalPriceUSD)}</span>}
            </div>
            <div className="flex items-center gap-2 mb-5">
              {product.inStock ? (
                <><CheckCircle size={16} className="text-green-500" /><span className="text-sm font-semibold text-green-600">In Stock</span></>
              ) : (
                <><XCircle size={16} className="text-red-400" /><span className="text-sm font-semibold text-red-500">Out of Stock — Enquire for ETA</span></>
              )}
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
            {Object.entries(product.specs).length > 0 && (
              <div className="mb-6 rounded-xl bg-ice p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Key Specs</p>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(product.specs).slice(0, 6).map(([key, val]) => (
                    <div key={key}>
                      <p className="text-xs text-gray-500">{key}</p>
                      <p className="text-sm font-semibold text-navy">{val}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-col gap-3">
              <a href={buildWhatsAppLink(product.name)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base py-3.5">
                <MessageCircle size={20} />
                Enquire on WhatsApp
              </a>
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-gray-100 pt-12">
          <h2 className="font-display text-2xl font-bold text-navy mb-6">Full Specifications</h2>
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            {Object.entries(product.specs).map(([key, val], i) => (
              <div key={key} className={`flex px-5 py-3 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-ice'}`}>
                <span className="w-48 flex-shrink-0 font-semibold text-navy">{key}</span>
                <span className="text-gray-600">{val}</span>
              </div>
            ))}
          </div>
        </div>
        {related.length > 0 && (
          <div className="mt-16 border-t border-gray-100 pt-12">
            <h2 className="font-display text-2xl font-bold text-navy mb-6">Related Products</h2>
            <ProductGrid products={related} columns={4} />
          </div>
        )}
      </div>
    </div>
  )
}
