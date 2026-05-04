import { NextResponse, type NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { productCreateSchema } from '@/lib/product-validation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get('category') ?? undefined
  const brand = searchParams.get('brand') ?? undefined
  const q = searchParams.get('q')?.trim()

  const rows = await prisma.product.findMany({
    where: {
      ...(category ? { category } : {}),
      ...(brand ? { brand } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: 'insensitive' } },
              { slug: { contains: q, mode: 'insensitive' } },
              { id: { contains: q, mode: 'insensitive' } },
            ],
          }
        : {}),
    },
    orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
  })

  return NextResponse.json({ products: rows, count: rows.length })
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = productCreateSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid product', issues: parsed.error.issues }, { status: 400 })
  }

  try {
    const created = await prisma.product.create({
      data: {
        ...parsed.data,
        specs: parsed.data.specs,
      },
    })
    return NextResponse.json({ product: created }, { status: 201 })
  } catch (err) {
    const msg = (err as Error).message
    if (msg.includes('Unique constraint')) {
      return NextResponse.json({ error: 'Product with that id or slug already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
