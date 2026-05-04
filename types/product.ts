export type Brand = 'LG' | 'Midea' | 'Daikin' | 'Carrier' | 'Gree' | 'Aux' | 'Other'
export type Category = 'residential' | 'commercial' | 'refrigeration' | 'spares'
export type BadgeType = 'New' | 'Sale' | 'Solar Ready' | 'Best Seller'

export interface Product {
  id: string
  slug: string
  name: string
  brand: Brand
  category: Category
  subCategory: string
  btu?: number
  roomSizeMin?: number
  roomSizeMax?: number
  isInverter?: boolean
  hasWifi?: boolean
  energyRating?: string
  priceUSD: number
  originalPriceUSD?: number
  images: string[]
  description: string
  specs: Record<string, string>
  inStock: boolean
  isFeatured: boolean
  badge?: BadgeType
  createdAt: string
}
