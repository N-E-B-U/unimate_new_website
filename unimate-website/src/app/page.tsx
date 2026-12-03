import dynamic from 'next/dynamic'
import { HeroSection } from '@/components/sections/HeroSection'
import { MainFunctionsSection } from '@/components/sections/MainFunctionsSection'
import { WhyUnimateSection } from '@/components/sections/WhyUnimateSection'

// Below-the-fold interactive sections deferred so they don't block TBT after hero paint.
const MarqueeSection = dynamic(
  () => import('@/components/sections/MarqueeSection').then((m) => m.MarqueeSection),
  { loading: () => <div style={{ height: 56 }} /> }
)
const FourStepsSection = dynamic(
  () => import('@/components/sections/FourStepsSection').then((m) => m.FourStepsSection),
  { loading: () => <div style={{ minHeight: 400 }} /> }
)
const CtaBandSection = dynamic(
  () => import('@/components/sections/CtaBandSection').then((m) => m.CtaBandSection),
  { loading: () => <div style={{ minHeight: 400 }} /> }
)

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <FourStepsSection />
      <MainFunctionsSection />
      <WhyUnimateSection />
      <CtaBandSection />
    </>
  )
}
