import { PrismaClient } from '@prisma/client'
import { products } from '../data/products'

const prisma = new PrismaClient()

async function main() {
  console.log(`Seeding ${products.length} products...`)
  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      create: {
        id: p.id,
        slug: p.slug,
        name: p.name,
        brand: p.brand,
        category: p.category,
        subCategory: p.subCategory,
        btu: p.btu ?? null,
        roomSizeMin: p.roomSizeMin ?? null,
        roomSizeMax: p.roomSizeMax ?? null,
        isInverter: p.isInverter ?? false,
        hasWifi: p.hasWifi ?? false,
        energyRating: p.energyRating ?? null,
        priceUSD: p.priceUSD,
        originalPriceUSD: p.originalPriceUSD ?? null,
        images: p.images,
        description: p.description,
        specs: p.specs,
        inStock: p.inStock,
        isFeatured: p.isFeatured,
        badge: p.badge ?? null,
        createdAt: new Date(p.createdAt),
      },
      update: {
        // Don't clobber prices on re-seed — only fill missing fields.
        slug: p.slug,
        name: p.name,
        brand: p.brand,
        category: p.category,
        subCategory: p.subCategory,
        btu: p.btu ?? null,
        roomSizeMin: p.roomSizeMin ?? null,
        roomSizeMax: p.roomSizeMax ?? null,
        isInverter: p.isInverter ?? false,
        hasWifi: p.hasWifi ?? false,
        energyRating: p.energyRating ?? null,
        images: p.images,
        description: p.description,
        specs: p.specs,
        badge: p.badge ?? null,
      },
    })
  }
  console.log('Done.')
}

main()
  .catch(err => {
    console.error(err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
