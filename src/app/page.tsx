import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import PlatformDiagram from '@/components/sections/PlatformDiagram'
import StatsSection from '@/components/sections/StatsSection'
import ProblemSection from '@/components/sections/ProblemSection'
import ProductSection from '@/components/sections/ProductSection'
import ConnectorsSection from '@/components/sections/ConnectorsSection'
import DeploymentSection from '@/components/sections/DeploymentSection'
import JurisdictionSection from '@/components/sections/JurisdictionSection'
import PillarsSection from '@/components/sections/PillarsSection'
import FAQSection from '@/components/sections/FAQSection'
import CtaSection from '@/components/sections/CtaSection'

const ogImageUrl = `https://www.anvax.in/api/og?title=${encodeURIComponent('The context layer for business AI')}`

export const metadata: Metadata = {
  title: 'Anvax: the context layer for business AI',
  description: "The AI workspace for enterprises that cannot put data into ChatGPT or Copilot. Model-agnostic, with a full audit record.",
  openGraph: {
    title: 'Anvax: the context layer for business AI',
    description: "The AI workspace for enterprises that cannot put data into ChatGPT or Copilot. Model-agnostic, with a full audit record.",
    url: 'https://www.anvax.in',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Anvax' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anvax: the context layer for business AI',
    description: "The AI workspace for enterprises that cannot put their data into ChatGPT, Glean, or Copilot. Audited and inside your perimeter.",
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
      <ProductSection />
      <ConnectorsSection />
      <DeploymentSection />
      <JurisdictionSection />
      <PillarsSection />
      <FAQSection />
      <CtaSection />
    </>
  )
}
