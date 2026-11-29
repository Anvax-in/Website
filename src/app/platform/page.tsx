import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import SectionHead from '@/components/ui/SectionHead'
import Tag from '@/components/ui/Tag'
import ContextLayerDiagram from '@/components/platform/ContextLayerDiagram'
import { logoTiles } from '@/content/connectors'
import styles from '@/pages/Platform.module.css'

const capabilities = [
  {
    href: '/platform/search',
    tag: 'Search',
    tagVariant: 'live' as const,
    h3: 'Find it in seconds. Cite the source.',
    desc: 'Hybrid retrieval across your entire document corpus, policies, contracts, circulars, emails, and structured data, with paragraph-level citations on every result.',
    color: 'var(--blue)',
    icon: 'M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0',
  },
  {
    href: '/platform/chat',
    tag: 'Chat',
    tagVariant: 'live' as const,
    h3: 'Ask your corpus. Get a cited answer.',
    desc: 'Multi-turn grounded chat anchored to retrieved context. The model says "not found in corpus" rather than fabricating. Thread history stays scoped to your tenant.',
    color: 'var(--teal)',
    icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  },
  {
    href: '/platform/agents',
    tag: 'Agents',
    tagVariant: 'live' as const,
    h3: 'Your regulatory environment, monitored 24/7.',
    desc: 'Persistent agents watch regulatory feeds for your jurisdiction. When a new circular drops, they classify, summarise, and route before your compliance officer opens email.',
    color: 'var(--ink-900)',
    icon: 'M12 8V4H8M2 4h20M20 4v16M4 4v16M2 20h20M9 12h6M9 16h6',
  },
  {
    href: '/platform/governance',
    tag: 'Governance',
    tagVariant: 'live' as const,
    h3: 'Compliance by construction. Not configuration.',
    desc: 'The governance layer sits between every user and every piece of data, audit trail, policy engine, PII redaction, and framework mappings wired into every capability from day one.',
    color: 'var(--blue)',
    icon: 'M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6z',
  },
]

const moats = [
  {
    icon: '🧠',
    h3: 'Persistent memory',
    desc: 'Every query, decision, and approval becomes part of a continuously updated corpus. The longer you use Anvax, the smarter your tenant instance gets, without any data leaving your boundary.',
  },
  {
    icon: '🔌',
    h3: 'Enterprise connector depth',
    desc: 'Microsoft 365, Google Workspace, Slack, Confluence, SharePoint, Salesforce, Snowflake, and Jira are pre-connected. Each integration takes weeks to build correctly, all of them ship on day one.',
  },
  {
    icon: '🗺️',
    h3: 'Jurisdiction packs',
    desc: 'Not a horizontal AI with a compliance checkbox. Control mappings, regulatory feeds, and workflow templates ship per jurisdiction, EU, UK, Gulf, Singapore, India, US, built from real customer requirements.',
  },
  {
    icon: '📋',
    h3: 'Compliance by construction',
    desc: 'Postgres RLS, per-tenant encryption keys, immutable audit chain, framework control mappings: not features you configure. They are the foundation. You cannot turn them off.',
  },
]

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
              to Anvax Workspace, Anvax Agents, and any AI tool your teams already use.
            </p>
          </div>
        </div>
      </section>

      <ContextLayerDiagram />

      {/* Capability overview grid */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Capabilities"
            title="Four surfaces. Each designed for a specific job."
            lede="Select a capability to go deeper, feature detail, technical specs, and how each one is governed."
          />
          <div className={styles.capabilityGrid}>
            {capabilities.map((cap) => (
              <Link key={cap.href} href={cap.href} className={styles.capabilityCard}>
                <div className={styles.capabilityCardTop}>
                  <div className={styles.capabilityIconWrap}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={cap.color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <path d={cap.icon} />
                    </svg>
                  </div>
                  <Tag variant={cap.tagVariant}>{cap.tag}</Tag>
                </div>
                <h3 className={styles.capabilityH3}>{cap.h3}</h3>
                <p className={styles.capabilityDesc}>{cap.desc}</p>
                <span className={styles.capabilityArrow}>See {cap.tag} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Moats */}
      <section className="section alt">
        <div className="container">
          <SectionHead
            eyebrow="Moats"
            title="Advantages that compound the longer you use Anvax."
            lede="Each layer deepens with every query, every workflow, every integration added to your instance."
          />
          <div className={styles.moatsGrid}>
            {moats.map((m) => (
              <div key={m.h3} className={styles.moatCard}>
                <div className={styles.moatHeader}>
                  <div className={styles.moatIcon}>{m.icon}</div>
                  <h3 className={styles.moatH3}>{m.h3}</h3>
                </div>
                <p className={styles.moatDesc}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connector logo wall */}
      <section className="section" id="connectors">
        <div className="container">
          <SectionHead
            eyebrow="Connectors"
            title="60+ sources. Pre-connected on day one."
            lede="Enterprise connectors, cloud storage, messaging, code platforms, and regional packs, India, Gulf, EU, ship in every deployment."
          />
          <div className={styles.logoGrid}>
            {logoTiles.map((tile) => (
              <div key={tile.name} className={styles.logoTile}>
                <Image src={tile.src} alt={tile.name} width={48} height={48} className={styles.logoImg} style={{ objectFit: 'contain' }} />
                <span className={styles.logoName}>{tile.name}</span>
                <span className={styles.logoKind}>{tile.kind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
