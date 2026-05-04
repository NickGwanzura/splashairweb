import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Package, DollarSign, Star, AlertTriangle } from 'lucide-react'

export const dynamic = 'force-dynamic'

async function loadStats() {
  if (!process.env.DATABASE_URL) return null
  try {
    const [total, featured, outOfStock, agg] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { isFeatured: true } }),
      prisma.product.count({ where: { inStock: false } }),
      prisma.product.aggregate({ _avg: { priceUSD: true } }),
    ])
    return { total, featured, outOfStock, avgPrice: agg._avg.priceUSD ?? 0 }
  } catch {
    return null
  }
}

export default async function AdminHome() {
  const stats = await loadStats()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-navy">Dashboard</h1>
        <p className="text-sm text-gray-500">Manage products, prices, and inventory.</p>
      </div>

      {!stats ? (
        <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertTriangle size={18} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Database not connected</p>
            <p className="mt-1">
              Set <code className="rounded bg-amber-100 px-1">DATABASE_URL</code> and run{' '}
              <code className="rounded bg-amber-100 px-1">npm run db:migrate</code> followed by{' '}
              <code className="rounded bg-amber-100 px-1">npm run db:seed</code>. The public site is currently serving the static seed catalog.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Stat icon={Package} label="Products" value={stats.total} />
          <Stat icon={Star} label="Featured" value={stats.featured} />
          <Stat icon={AlertTriangle} label="Out of stock" value={stats.outOfStock} />
          <Stat icon={DollarSign} label="Avg price (USD)" value={`$${stats.avgPrice.toFixed(0)}`} />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ActionCard
          href="/admin/products"
          title="Browse & edit products"
          desc="Search, filter by brand or category, edit prices, toggle featured/in-stock, delete."
        />
        <ActionCard
          href="/admin/products/new"
          title="Add a new product"
          desc="Create a new SKU. ID and slug must be unique."
        />
        <ActionCard
          href="/admin/products/bulk-price"
          title="Bulk price update"
          desc="Apply a percentage or flat-rate price change across a brand or category."
        />
      </div>
    </div>
  )
}

function Stat({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gray-500">
        <Icon size={14} />
        {label}
      </div>
      <p className="mt-2 font-display text-2xl font-extrabold text-navy tabular-nums">{value}</p>
    </div>
  )
}

function ActionCard({ href, title, desc }: { href: string; title: string; desc: string }) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-gray-200 bg-white p-5 transition hover:border-cyan-DEFAULT hover:shadow-md"
    >
      <p className="font-display font-bold text-navy">{title}</p>
      <p className="mt-1 text-sm text-gray-500">{desc}</p>
    </Link>
  )
}
