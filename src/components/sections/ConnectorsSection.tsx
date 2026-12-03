'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { CONNECTOR_COUNT, connectors } from '@/content/connectors'
import styles from './ConnectorsSection.module.css'

const TOTAL = CONNECTOR_COUNT

/* Short tab labels for the homepage; the full catalog and its filter live on /connectors. */
const TABS = [
  { label: 'All', cat: null },
  { label: 'Documents', cat: 'Documents and knowledge' },
  { label: 'Conversations', cat: 'Conversations' },
  { label: 'Customers', cat: 'Customers and support' },
  { label: 'Engineering', cat: 'Projects and engineering' },
  { label: 'Data', cat: 'Data and storage' },
] as const
type Tab = (typeof TABS)[number]['label']

const POINTS = [
  'Permissions synced at the source',
  'Nothing to migrate or copy',
  'New connectors built on request',
]

function Check() {
  return (
    <span className={styles.check} aria-hidden="true">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
    </span>
  )
}

export default function ConnectorsSection() {
  const [cat, setCat] = useState<Tab>('All')
  const tab = TABS.find((t) => t.label === cat)!
  const shown = (tab.cat ? connectors.filter((c) => c.category === tab.cat) : connectors).slice(0, 14)
  const rest = TOTAL - shown.length

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.eyebrow}>Connectors</div>
          <h2 className={styles.h2}>Reads the systems you already run.</h2>
          <p className={styles.lede}>
            Permissions are inherited from the source system on every query,
            so a connector never widens what someone can already see.
          </p>
          <ul className={styles.points}>
            {POINTS.map((p) => (
              <li key={p}><Check />{p}</li>
            ))}
          </ul>
          <Button href="/connectors" variant="primary" arrow className={styles.cta}>
            Browse all {TOTAL} connectors
          </Button>
        </div>

        <div className={styles.browser}>
          <div className={styles.tabs} role="tablist" aria-label="Connector categories">
            {TABS.map(({ label }) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={cat === label}
                className={`${styles.tab} ${cat === label ? styles.tabOn : ''}`}
                onClick={() => setCat(label)}
              >
                {label}
              </button>
            ))}
          </div>

          <ul className={styles.grid}>
            {shown.map(({ name, logo }) => (
              <li key={name} className={styles.tile}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo} alt="" width={34} height={34} className={styles.logo} />
                <span className={styles.tileName}>{name}</span>
              </li>
            ))}
            <li>
              <a href="/connectors" className={`${styles.tile} ${styles.more}`}>
                <span className={styles.moreNum}>{rest}</span>
                <span className={styles.moreLabel}>more connectors</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
