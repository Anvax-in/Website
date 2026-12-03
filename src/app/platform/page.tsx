import type { Metadata } from 'next'
import Button from '@/components/ui/Button'
import CtaSection from '@/components/sections/CtaSection'
import SectionHead from '@/components/ui/SectionHead'
import PlatformDiagram from '@/components/sections/PlatformDiagram'
import SurfaceRows from '@/components/platform/SurfaceRows'
import ContextLayers from '@/components/platform/ContextLayers'
import ConnectorPreview from '@/components/platform/ConnectorPreview'
import styles from '@/pages/Platform.module.css'

const platformOgImageUrl = `https://www.anvax.in/api/og?title=${encodeURIComponent('Platform')}`

export const metadata: Metadata = {
  title: 'How the Anvax context layer works',
  description: 'Connect your systems, understand how your business fits together, and serve governed context to Anvax and to the AI tools your teams already use.',
  openGraph: {
    title: 'How the Anvax context layer works',
    description: 'Connect your systems, understand how your business fits together, and serve governed context to Anvax and to the AI tools your teams already use.',
    url: 'https://www.anvax.in/platform',
    images: [{ url: platformOgImageUrl, width: 1200, height: 630, alt: 'Anvax Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How the Anvax context layer works',
    description: 'Connect your systems, understand how your business fits together, and serve governed context to Anvax and to the AI tools your teams already use.',
    images: [platformOgImageUrl],
  },
  alternates: { canonical: 'https://www.anvax.in/platform', languages: { 'x-default': 'https://www.anvax.in/platform', en: 'https://www.anvax.in/platform' } },
}

export default function Platform() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.lattice} aria-hidden="true" />
        <div className="container">
          <div className={styles.heroInner}>
            <p className={styles.heroEyebrow}>Platform</p>
            <h1 className={styles.heroH1}>
              How the context layer works.
            </h1>
            <p className={styles.heroLede}>
              Connect your systems, with their permissions intact. Understand how
              documents, people, customers, and work relate. Serve governed context
              to Anvax Assistant, Anvax Agents, and any AI tool your teams already use.
            </p>
            <div className={styles.heroActions}>
              <Button href="/contact" variant="primary" arrow>Book a demo</Button>
              <Button href="/connectors" variant="secondary">See connectors</Button>
            </div>
          </div>
        </div>
      </section>

      <PlatformDiagram showHead={false} />

      {/* The three layers of the context layer */}
      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="The context layer"
            title="Three layers under every answer."
            lede="Knowledge connects your systems, Intelligence understands how your business fits together, and Guard applies your rules. Every question passes through all three, bottom to top."
          />
          <ContextLayers />
        </div>
      </section>

      {/* What your teams use */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Built on the context layer"
            title="Three ways your teams use it."
            lede="Anvax Assistant, Anvax Agents and Anvax MCP share one context layer, so every answer and every action follows the same rules."
          />
          <SurfaceRows />
        </div>
      </section>

      {/* Connectors: a short preview, full list on /connectors */}
      <section className="section alt" id="connectors">
        <div className="container">
          <SectionHead
            eyebrow="Connectors"
            title="100 connectors. Pre-connected on day one."
            lede="Documents, messaging, CRM, engineering and data systems, with permissions inherited from each source."
          />
          <ConnectorPreview />
        </div>
      </section>

      <CtaSection
        title="See the context layer on your own systems."
        body="Connect one team's systems and ask your real questions. Live in two weeks."
        primary={{ label: 'Book a demo', href: '/contact' }}
        secondary={{ label: 'Security and governance', href: '/security' }}
      />
    </>
  )
}
