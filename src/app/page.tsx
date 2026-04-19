import Hero from '@/components/sections/Hero'
import Products from '@/components/sections/Products'
import Categories from '@/components/sections/Categories'
import BestSellers from '@/components/sections/BestSellers'
import Features from '@/components/sections/Features'
import Reviews from '@/components/sections/Reviews'
import Promotions from '@/components/sections/Promotions'
import TrustSignals from '@/components/sections/TrustSignals'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSignals />
      <Products />
      <Categories />
      <BestSellers />
      <Features />
      <Promotions />
      <Reviews />
      <FAQ />
      <Contact />
    </>
  )
}
