import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Plus, AlertTriangle } from 'lucide-react'
import { ProductsTable } from './ProductsTable'

export const dynamic = 'force-dynamic'

type Search = { category?: string; brand?: string; q?: string }

export default async function ProductsAdminPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams

  if (!process.env.DATABASE_URL) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        <div className="flex items-start gap-3">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Database not connected</p>
            <p className="mt-1">Configure <code>DATABASE_URL</code> to manage products.</p>
          </div>
        </div>
      </div>
    )
  }

  const products = await prisma.product.findMany({
    where: {
      ...(sp.category ? { category: sp.category } : {}),
      ...(sp.brand ? { brand: sp.brand } : {}),
      ...(sp.q
        ? {
            OR: [
              { name: { contains: sp.q, mode: 'insensitive' } },
              { slug: { contains: sp.q, mode: 'insensitive' } },
              { id: { contains: sp.q, mode: 'insensitive' } },
            ],
          }
        : {}),
    },
    orderBy: [{ isFeatured: 'desc' }, { category: 'asc' }, { brand: 'asc' }, { name: 'asc' }],
  })

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy">Products</h1>
          <p className="text-sm text-gray-500">{products.length} item{products.length === 1 ? '' : 's'}</p>
        </div>
        <Link href="/admin/products/new" className="inline-flex items-center gap-1.5 rounded-md bg-navy px-3.5 py-2 text-sm font-semibold text-white hover:bg-navy-mid">
          <Plus size={14} /> Add product
        </Link>
      </div>

      <form className="flex flex-wrap items-center gap-2 rounded-lg border border-gray-200 bg-white p-3">
        <input
          name="q"
          defaultValue={sp.q ?? ''}
          placeholder="Search name, slug, or ID…"
          className="flex-1 min-w-[200px] rounded-md border border-gray-200 px-3 py-1.5 text-sm focus:border-cyan-DEFAULT focus:outline-none"
        />
        <select name="category" defaultValue={sp.category ?? ''} className="rounded-md border border-gray-200 px-3 py-1.5 text-sm">
          <option value="">All categories</option>
          <option value="residential">Residential</option>
          <option value="commercial">Commercial</option>
          <option value="refrigeration">Refrigeration</option>
          <option value="spares">Spares</option>
        </select>
        <select name="brand" defaultValue={sp.brand ?? ''} className="rounded-md border border-gray-200 px-3 py-1.5 text-sm">
          <option value="">All brands</option>
          {['LG', 'Midea', 'Daikin', 'Carrier', 'Gree', 'Aux', 'Other'].map(b => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <button className="rounded-md bg-cyan-DEFAULT px-3 py-1.5 text-sm font-semibold text-navy hover:bg-cyan-light">Filter</button>
        <Link href="/admin/products" className="rounded-md px-3 py-1.5 text-sm text-gray-500 hover:text-navy">Reset</Link>
      </form>

      <ProductsTable
        initialProducts={products.map(p => ({
          id: p.id,
          name: p.name,
          brand: p.brand,
          category: p.category,
          priceUSD: p.priceUSD,
          inStock: p.inStock,
          isFeatured: p.isFeatured,
        }))}
      />
    </div>
  )
}
