import 'server-only'
import { prisma } from '@/lib/prisma'
import { products as seedProducts } from '@/data/products'
import type { Product, Brand, Category, BadgeType } from '@/types/product'

// Read-through helper: tries the DB first, falls back to the static seed if the DB
// isn't available (e.g. local dev without DATABASE_URL set, or fresh Railway env
// before migrations have run). Public site stays renderable in either case.

let warned = false
function warnFallback(err: unknown) {
  if (!warned) {
    warned = true
    console.warn('[products] DB unavailable, using static seed:', (err as Error)?.message)
  }
}

function rowToProduct(row: {
  id: string
  slug: string
  name: string
  brand: string
  category: string
  subCategory: string
  btu: number | null
  roomSizeMin: number | null
  roomSizeMax: number | null
  isInverter: boolean
  hasWifi: boolean
  energyRating: string | null
  priceUSD: number
  originalPriceUSD: number | null
  images: string[]
  description: string
  specs: unknown
  inStock: boolean
  isFeatured: boolean
  badge: string | null
  createdAt: Date
}): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand as Brand,
    category: row.category as Category,
    subCategory: row.subCategory,
    btu: row.btu ?? undefined,
    roomSizeMin: row.roomSizeMin ?? undefined,
    roomSizeMax: row.roomSizeMax ?? undefined,
    isInverter: row.isInverter,
    hasWifi: row.hasWifi,
    energyRating: row.energyRating ?? undefined,
    priceUSD: row.priceUSD,
    originalPriceUSD: row.originalPriceUSD ?? undefined,
    images: row.images,
    description: row.description,
    specs: (row.specs as Record<string, string>) ?? {},
    inStock: row.inStock,
    isFeatured: row.isFeatured,
    badge: (row.badge as BadgeType | null) ?? undefined,
    createdAt: row.createdAt.toISOString().slice(0, 10),
  }
}

export async function getProducts(): Promise<Product[]> {
  if (!process.env.DATABASE_URL) return seedProducts
  try {
    const rows = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } })
    if (rows.length === 0) return seedProducts
    return rows.map(rowToProduct)
  } catch (err) {
    warnFallback(err)
    return seedProducts
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!process.env.DATABASE_URL) {
    return seedProducts.find(p => p.slug === slug) ?? null
  }
  try {
    const row = await prisma.product.findUnique({ where: { slug } })
    if (row) return rowToProduct(row)
    return seedProducts.find(p => p.slug === slug) ?? null
  } catch (err) {
    warnFallback(err)
    return seedProducts.find(p => p.slug === slug) ?? null
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!process.env.DATABASE_URL) {
    return seedProducts.find(p => p.id === id) ?? null
  }
  try {
    const row = await prisma.product.findUnique({ where: { id } })
    return row ? rowToProduct(row) : null
  } catch (err) {
    warnFallback(err)
    return seedProducts.find(p => p.id === id) ?? null
  }
}
