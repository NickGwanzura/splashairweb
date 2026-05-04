import { HeroSlider } from '@/components/home/HeroSlider'
import { TrustBar } from '@/components/home/TrustBar'
import { BrandStory } from '@/components/home/BrandStory'
import { ResidentialProductGrid } from '@/components/home/ResidentialProductGrid'
import { EnergySavingsCallout } from '@/components/home/EnergySavingsCallout'
import { ShopByRoomSize } from '@/components/home/ShopByRoomSize'
import { RefrigerationCallout } from '@/components/home/RefrigerationCallout'
import { CommercialCallout } from '@/components/home/CommercialCallout'
import { SparesCategoryGrid } from '@/components/home/SparesCategoryGrid'
import { BrandLogos } from '@/components/home/BrandLogos'
import { TestimonialsCarousel } from '@/components/home/TestimonialsCarousel'
import { BranchesCallout } from '@/components/home/BranchesCallout'
import { LatestNews } from '@/components/home/LatestNews'
import { getProducts } from '@/lib/products'

export default async function HomePage() {
  const products = await getProducts()
  return (
    <>
      <HeroSlider />
      <TrustBar />
      <BrandStory />
      <ResidentialProductGrid products={products} />
      <EnergySavingsCallout />
      <ShopByRoomSize />
      <RefrigerationCallout />
      <CommercialCallout />
      <SparesCategoryGrid />
      <BrandLogos />
      <TestimonialsCarousel />
      <BranchesCallout />
      <LatestNews />
    </>
  )
}
