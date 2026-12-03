import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import PlatformDiagram from '@/components/sections/PlatformDiagram'
import StatsSection from '@/components/sections/StatsSection'
import ProblemSection from '@/components/sections/ProblemSection'
import BeforeAfterSection from '@/components/sections/BeforeAfterSection'
import ProductSection from '@/components/sections/ProductSection'
import ConnectorsSection from '@/components/sections/ConnectorsSection'
import CloudRulesSection from '@/components/sections/CloudRulesSection'
import FAQSection from '@/components/sections/FAQSection'
import CtaSection from '@/components/sections/CtaSection'

const ogImageUrl = `https://www.anvax.in/api/og?title=${encodeURIComponent('The context layer for business AI')}`

export const metadata: Metadata = {
  title: 'Anvax: the context layer for business AI',
  description: "Anvax connects your systems once, keeps their permissions, and gives Copilot, ChatGPT, Claude and Anvax's own Assistant and Agents the same governed context, inside an environment isolated to you.",
  openGraph: {
    title: 'Anvax: the context layer for business AI',
    description: "Anvax connects your systems once, keeps their permissions, and gives Copilot, ChatGPT, Claude and Anvax's own Assistant and Agents the same governed context, inside an environment isolated to you.",
    url: 'https://www.anvax.in',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Anvax' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anvax: the context layer for business AI',
    description: "Anvax connects your systems once, keeps their permissions, and gives Copilot, ChatGPT, Claude and Anvax's own Assistant and Agents the same governed context, inside an environment isolated to you.",
    images: [ogImageUrl],
  },
  alternates: { canonical: 'https://www.anvax.in', languages: { 'x-default': 'https://www.anvax.in', en: 'https://www.anvax.in' } },
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <PlatformDiagram />
      <StatsSection />
      <ProblemSection />
      <BeforeAfterSection />
      <ProductSection />
      <ConnectorsSection />
      <CloudRulesSection />
      <FAQSection />
      <CtaSection />
    </>
  )
}
