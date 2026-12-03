'use client'

import { useState } from 'react'
import { CONNECTOR_CATEGORIES, connectors, type ConnectorCategory } from '@/content/connectors'
import styles from './ConnectorDirectory.module.css'

type Filter = 'All' | ConnectorCategory

const FILTERS: { name: Filter; count: number }[] = [
  { name: 'All', count: connectors.length },
  ...CONNECTOR_CATEGORIES.map((c) => ({ name: c, count: connectors.filter((x) => x.category === c).length })),
]

export default function ConnectorDirectory() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = filter === 'All' ? connectors : connectors.filter((c) => c.category === filter)
  const label = filter === 'All' ? 'All connectors' : filter

  return (
    <div className={styles.layout}>
      <nav className={styles.filters} aria-label="Connector categories">
        {FILTERS.map((f) => (
          <button
            key={f.name}
            type="button"
            className={`${styles.filter} ${f.name === filter ? styles.active : ''}`}
            aria-pressed={f.name === filter}
            onClick={() => setFilter(f.name)}
          >
            {f.name}
            <span className={styles.count}>{f.count}</span>
          </button>
        ))}
      </nav>

      <div className={styles.results}>
        <p className={styles.label} aria-live="polite">
          {label} · {shown.length}
        </p>
        <ul className={styles.grid}>
          {shown.map((c) => (
            <li key={c.name} className={styles.tile}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.logo} alt="" width={32} height={32} loading="lazy" className={c.wide ? styles.wide : undefined} />
              <span className={styles.name}>{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
