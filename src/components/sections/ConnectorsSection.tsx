'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import styles from './ConnectorsSection.module.css'

const TOTAL = 80

const CATEGORIES = ['All', 'Documents', 'Communication', 'CRM and support', 'Engineering', 'Data'] as const
type Category = (typeof CATEGORIES)[number]

const CONNECTORS: { name: string; logo: string; cat: Exclude<Category, 'All'> }[] = [
  { name: 'Google Drive',    logo: 'google-drive',    cat: 'Documents' },
  { name: 'SharePoint',      logo: 'sharepoint',      cat: 'Documents' },
  { name: 'Confluence',      logo: 'confluence',      cat: 'Documents' },
  { name: 'Notion',          logo: 'notion',          cat: 'Documents' },
  { name: 'Box',             logo: 'box',             cat: 'Documents' },
  { name: 'Dropbox',         logo: 'dropbox',         cat: 'Documents' },
  { name: 'Slack',           logo: 'slack',           cat: 'Communication' },
  { name: 'Microsoft Teams', logo: 'microsoft-teams', cat: 'Communication' },
  { name: 'Gmail',           logo: 'gmail',           cat: 'Communication' },
  { name: 'Salesforce',      logo: 'salesforce',      cat: 'CRM and support' },
  { name: 'HubSpot',         logo: 'hubspot',         cat: 'CRM and support' },
  { name: 'Zendesk',         logo: 'zendesk',         cat: 'CRM and support' },
  { name: 'Freshdesk',       logo: 'freshdesk',       cat: 'CRM and support' },
  { name: 'Jira',            logo: 'jira',            cat: 'Engineering' },
  { name: 'GitHub',          logo: 'github',          cat: 'Engineering' },
  { name: 'GitLab',          logo: 'gitlab',          cat: 'Engineering' },
  { name: 'Linear',          logo: 'linear',          cat: 'Engineering' },
  { name: 'Asana',           logo: 'asana',           cat: 'Engineering' },
  { name: 'Snowflake',       logo: 'snowflake',       cat: 'Data' },
  { name: 'Amazon S3',       logo: 'aws-s3',          cat: 'Data' },
]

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
  const [cat, setCat] = useState<Category>('All')
  const shown = cat === 'All' ? CONNECTORS.slice(0, 14) : CONNECTORS.filter((c) => c.cat === cat)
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
          <Button href="/integrations" variant="primary" arrow className={styles.cta}>
            Browse all {TOTAL} connectors
          </Button>
        </div>

        <div className={styles.browser}>
          <div className={styles.tabs} role="tablist" aria-label="Connector categories">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                className={`${styles.tab} ${cat === c ? styles.tabOn : ''}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <ul className={styles.grid}>
            {shown.map(({ name, logo }) => (
              <li key={name} className={styles.tile}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/logos/${logo}.svg`} alt="" width={34} height={34} className={styles.logo} />
                <span className={styles.tileName}>{name}</span>
              </li>
            ))}
            <li>
              <a href="/integrations" className={`${styles.tile} ${styles.more}`}>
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
