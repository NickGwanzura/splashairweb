import { z } from 'zod'

const BRANDS = ['LG', 'Midea', 'Daikin', 'Carrier', 'Gree', 'Aux', 'Other'] as const
const CATEGORIES = ['residential', 'commercial', 'refrigeration', 'spares'] as const
const BADGES = ['New', 'Sale', 'Solar Ready', 'Best Seller'] as const

export const productCreateSchema = z.object({
  id: z.string().min(1).max(64),
  slug: z.string().min(1).max(160).regex(/^[a-z0-9-]+$/, 'lowercase letters, digits, hyphens only'),
  name: z.string().min(1).max(200),
  brand: z.enum(BRANDS),
  category: z.enum(CATEGORIES),
  subCategory: z.string().min(1).max(80),
  btu: z.number().int().positive().optional().nullable(),
  roomSizeMin: z.number().int().nonnegative().optional().nullable(),
  roomSizeMax: z.number().int().nonnegative().optional().nullable(),
  isInverter: z.boolean().optional().default(false),
  hasWifi: z.boolean().optional().default(false),
  energyRating: z.string().max(16).optional().nullable(),
  priceUSD: z.number().nonnegative(),
  originalPriceUSD: z.number().nonnegative().optional().nullable(),
  images: z.array(z.string().url()).default([]),
  description: z.string().min(1),
  specs: z.record(z.string(), z.string()).default({}),
  inStock: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  badge: z.enum(BADGES).optional().nullable(),
})

export const productUpdateSchema = productCreateSchema.partial().omit({ id: true })

export const bulkPriceSchema = z.object({
  filter: z
    .object({
      category: z.enum(CATEGORIES).optional(),
      brand: z.enum(BRANDS).optional(),
    })
    .optional(),
  // Apply EITHER a percentage delta (e.g. 10 = +10%) OR a flat new price.
  percentDelta: z.number().optional(),
  setPriceUSD: z.number().nonnegative().optional(),
})
