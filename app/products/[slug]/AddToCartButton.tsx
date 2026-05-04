'use client'

import { ShoppingBag } from 'lucide-react'
import { Product } from '@/types/product'
import { useCart } from '@/components/cart/CartContext'

export function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()
  return (
    <button
      onClick={() => addItem({ productId: product.id, name: product.name, priceUSD: product.priceUSD, image: product.images[0] })}
      disabled={!product.inStock}
      className="btn-outline text-base py-3.5 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      <ShoppingBag size={20} />
      Add to Quote Cart
    </button>
  )
}
