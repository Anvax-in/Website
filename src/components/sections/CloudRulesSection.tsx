import ComplianceBadgeWall from '@/components/ui/ComplianceBadgeWall'
import styles from './CloudRulesSection.module.css'

const tiers = [
  {
    kicker: 'Fastest to deploy',
    title: 'Shared cloud',
    body: 'Fully managed by Anvax in your region, data isolated to your environment.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
      </svg>
    ),
  },
  {
    kicker: 'Your cloud. Your control.',
    title: 'Sovereign / private cloud',
    body: 'Deployed into your own AWS, Azure or GCP, or an approved sovereign provider.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10" />
      </svg>
    ),
  },
  {
    kicker: 'Runs entirely inside your facility',
    title: 'On-prem / air-gapped',
    body: 'Runs entirely inside your facility, with no dependency on Anvax-hosted services.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
]

const bullets = [
  'Permissions inherited from every source.',
  'PII redacted before any model sees it.',
  'Policy guardrails on every answer.',
  'Every query logged.',
]

function Tick() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--positive)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export default function CloudRulesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.eyebrow}>Your infrastructure</div>
          <h2 className={styles.h2}>Your cloud, your rules.</h2>
          <p className={styles.lede}>
            Capability doesn&apos;t degrade as you move down the tiers.
          </p>
        </div>

        <div className={styles.tiers}>
          {tiers.map(({ kicker, title, body, icon }) => (
            <div key={title} className={styles.card}>
              <div className={styles.iconWrap}>{icon}</div>
              <div className={styles.kicker}>{kicker}</div>
              <h3 className={styles.h3}>{title}</h3>
              <p className={styles.body}>{body}</p>
            </div>
          ))}
        </div>

        <ul className={styles.bullets}>
          {bullets.map((b) => (
            <li key={b}>
              <Tick />
              {b}
            </li>
          ))}
        </ul>

        <div className={styles.badges}>
          <ComplianceBadgeWall oneLine />
        </div>
      </div>
    </section>
  )
}
