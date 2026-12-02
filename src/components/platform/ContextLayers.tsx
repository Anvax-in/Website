import Link from 'next/link'
import styles from './ContextLayers.module.css'

/* Direction A, "Stacked layers": a drawing of three stacked slabs
   (Knowledge at the bottom, Intelligence, Guard on top) beside one card per layer.
   The drawing is decorative; the cards carry the meaning. */

const ICON = {
  knowledge: 'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  intelligence: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  guard: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  check: 'M20 6 9 17l-5-5',
}

const LOGOS = ['sharepoint-icon', 'slack', 'salesforce', 'jira', 'google-drive', 'confluence-icon', 'snowflake-icon', 'gmail', 'zendesk']

/* top to bottom, matching the stack */
const LAYERS = [
  {
    key: 'guard' as const,
    name: 'Anvax Guard',
    tagline: 'Your rules, on every answer.',
    body: 'Sits between every user, every model and every piece of data, so the same rules apply to every answer and every action.',
    items: ['Threat detection', 'PII redaction', 'Policy guardrails', 'Audit trail'],
    link: { label: 'See governance', href: '/platform/governance' },
  },
  {
    key: 'intelligence' as const,
    name: 'Anvax Intelligence',
    tagline: 'Grounds AI in how your business works.',
    body: 'Understands how people and business context relate, so answers fit your company rather than a generic one.',
    items: ['People and teams', 'Accounts and projects', 'Workflows', 'Ownership'],
  },
  {
    key: 'knowledge' as const,
    name: 'Anvax Knowledge',
    tagline: 'Every source, always in sync.',
    body: 'Connects the systems you already run and keeps them in sync, with every document carrying its source permissions.',
    items: ['Hybrid retrieval', 'Permission-aware', 'Real-time sync', 'Cited answers'],
  },
]

function Svg({ d, size = 20, stroke = 2 }: { d: string; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

function Stack() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.tilt}>
        <div className={`${styles.slab} ${styles.slabKnowledge}`}>
          <div className={styles.logoGrid}>
            {LOGOS.map((k) => (
              <span key={k} className={styles.logoTile}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/assets/logos/${k}.svg`} alt="" width={30} height={30} />
              </span>
            ))}
          </div>
        </div>
        <div className={`${styles.slab} ${styles.slabIntelligence}`}>
          <div className={styles.venn}>
            <span className={styles.people} />
            <span className={styles.business} />
          </div>
        </div>
        <div className={`${styles.slab} ${styles.slabGuard}`}>
          <span className={styles.shield}><Svg d={ICON.guard} size={62} stroke={1.8} /></span>
        </div>
      </div>
    </div>
  )
}

export default function ContextLayers() {
  return (
    <div className={styles.grid}>
      <Stack />
      <div className={styles.cards}>
        {LAYERS.map((l) => (
          <article key={l.key} className={`${styles.card} ${styles[l.key]}`}>
            <div className={styles.head}>
              <span className={styles.icon}><Svg d={ICON[l.key]} size={22} /></span>
              <div>
                <h3 className={styles.name}>{l.name}</h3>
                <p className={styles.tagline}>{l.tagline}</p>
              </div>
            </div>
            <p className={styles.body}>{l.body}</p>
            <ul className={styles.items}>
              {l.items.map((it) => (
                <li key={it} className={styles.item}>
                  <span className={styles.tick}><Svg d={ICON.check} size={12} stroke={2.6} /></span>
                  {it}
                </li>
              ))}
            </ul>
            {l.link && (
              <Link href={l.link.href} className={styles.more}>
                {l.link.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
