const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '2637XXXXXXXX'

export function buildWhatsAppLink(productName?: string, message?: string): string {
  const text = message
    ? message
    : productName
    ? `Hi Splash Air, I'm interested in the ${productName}. Please send me pricing and availability.`
    : `Hi Splash Air, I'd like to enquire about your products and services.`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function buildQuoteWhatsAppLink(items: { name: string; quantity: number; priceUSD: number }[]): string {
  const itemsList = items.map(i => `• ${i.quantity}x ${i.name} @ $${i.priceUSD}`).join('\n')
  const text = `Hi Splash Air, I'd like a quote for the following items:\n\n${itemsList}\n\nPlease confirm availability and pricing.`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
