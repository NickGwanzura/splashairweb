import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MessageCircle, AlertCircle, ChevronRight } from 'lucide-react'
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
  const related = all
    .filter(p => p.slug !== product.slug && (p.brand === product.brand || p.category === product.category))
    .slice(0, 4)

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="border-b border-gray-100 bg-gradient-to-b from-ice/60 to-white">
        <div className="mx-auto max-w-7xl px-4 py-3 lg:px-6">
          <nav className="flex items-center gap-1 text-xs text-gray-500" aria-label="Breadcrumb">
            <Link href="/" className="font-medium transition-colors hover:text-navy">Home</Link>
            <ChevronRight size={12} className="text-gray-300" />
            <Link href="/air-conditioning" className="font-medium capitalize transition-colors hover:text-navy">Products</Link>
            <ChevronRight size={12} className="text-gray-300" />
            <span className="max-w-xs truncate font-semibold text-navy">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.images} productName={product.name} />

          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400">{product.brand}</span>
              {product.badge && <Badge label={product.badge} />}
            </div>
            <h1 className="mb-5 font-display text-3xl font-black leading-[1.1] tracking-tight text-navy md:text-4xl lg:text-[2.625rem]">
              {product.name}
            </h1>
            <div className="mb-4 flex items-baseline gap-3">
              <span className="font-display text-4xl font-black text-navy tabular-nums">
                {formatUSD(product.priceUSD)}
              </span>
              {product.originalPriceUSD && (
                <span className="text-xl text-gray-400 line-through tabular-nums">
                  {formatUSD(product.originalPriceUSD)}
                </span>
              )}
              {product.originalPriceUSD && (
                <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-red-600 ring-1 ring-inset ring-red-200">
                  Save {formatUSD(product.originalPriceUSD - product.priceUSD)}
                </span>
              )}
            </div>

            {/* Stock indicator */}
            <div
              className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${
                product.inStock
                  ? 'border-green-200 bg-green-50 text-green-700'
                  : 'border-red-200 bg-red-50 text-red-600'
              }`}
            >
              {product.inStock ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  In Stock
                </>
              ) : (
                <>
                  <AlertCircle size={14} className="text-red-500" strokeWidth={2.4} />
                  Out of Stock — Enquire for ETA
                </>
              )}
            </div>

            <p className="mb-6 leading-relaxed text-gray-600">{product.description}</p>

            {Object.entries(product.specs).length > 0 && (
              <div className="mb-6 overflow-hidden rounded-2xl border border-cyan-light/15 bg-gradient-to-b from-ice/60 to-white p-5">
                <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-DEFAULT">
                  <span aria-hidden className="inline-block h-px w-5 bg-cyan-DEFAULT/60" />
                  Key Specs
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  {Object.entries(product.specs).slice(0, 6).map(([key, val]) => (
                    <div key={key} className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">{key}</p>
                      <p className="truncate text-sm font-semibold text-navy">{val}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3">
              <a
                href={buildWhatsAppLink(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-base py-3.5"
              >
                <MessageCircle size={20} />
                Enquire on WhatsApp
              </a>
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>

        {/* Full Specs */}
        <div className="mt-16 border-t border-gray-100 pt-12">
          <h2 className="mb-6 font-display text-2xl font-bold tracking-tight text-navy">Full Specifications</h2>
          <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-card">
            {Object.entries(product.specs).map(([key, val], i) => (
              <div
                key={key}
                className={`flex flex-col gap-1 px-5 py-3.5 text-sm transition-colors hover:bg-cyan-pale/40 sm:flex-row sm:gap-0 ${
                  i % 2 === 0 ? 'bg-white' : 'bg-ice/60'
                }`}
              >
                <span className="w-48 flex-shrink-0 text-[11px] font-bold uppercase tracking-wider text-gray-500 sm:text-sm sm:font-semibold sm:normal-case sm:tracking-normal sm:text-navy">
                  {key}
                </span>
                <span className="text-gray-700 sm:flex-1">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-gray-100 pt-12">
            <h2 className="mb-6 font-display text-2xl font-bold tracking-tight text-navy">Related Products</h2>
            <ProductGrid products={related} columns={4} />
          </div>
        )}
      </div>
    </div>
  )
}
