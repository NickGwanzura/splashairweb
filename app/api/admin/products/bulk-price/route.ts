import { NextResponse, type NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import { bulkPriceSchema } from '@/lib/product-validation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null)
  const parsed = bulkPriceSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request', issues: parsed.error.issues }, { status: 400 })
  }
  const { filter, percentDelta, setPriceUSD } = parsed.data

  if (percentDelta === undefined && setPriceUSD === undefined) {
    return NextResponse.json({ error: 'Provide percentDelta or setPriceUSD' }, { status: 400 })
  }

  const where = {
    ...(filter?.category ? { category: filter.category } : {}),
    ...(filter?.brand ? { brand: filter.brand } : {}),
  }

  if (setPriceUSD !== undefined) {
    const result = await prisma.product.updateMany({ where, data: { priceUSD: setPriceUSD } })
    return NextResponse.json({ updated: result.count })
  }

  // Percentage delta: must read each row, compute, write back. Wrap in a tx.
  const targets = await prisma.product.findMany({ where, select: { id: true, priceUSD: true } })
  const factor = 1 + (percentDelta as number) / 100
  await prisma.$transaction(
    targets.map(t =>
      prisma.product.update({
        where: { id: t.id },
        data: { priceUSD: Math.round(t.priceUSD * factor * 100) / 100 },
      }),
    ),
  )
  return NextResponse.json({ updated: targets.length })
}
