import { NextResponse, type NextRequest } from 'next/server'
import { getProducts } from '@/lib/products'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category')
  const brand = searchParams.get('brand')
  const featured = searchParams.get('featured')

  let products = await getProducts()
  if (category) products = products.filter(p => p.category === category)
  if (brand) products = products.filter(p => p.brand === brand)
  if (featured === 'true') products = products.filter(p => p.isFeatured)

  return NextResponse.json({ products, count: products.length })
}
