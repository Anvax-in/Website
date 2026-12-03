import Button from '@/components/ui/Button'
import SectionHead from '@/components/ui/SectionHead'
import CtaSection from '@/components/sections/CtaSection'
import { industries } from '@/content/industries'
import { CONNECTOR_COUNT } from '@/content/connectors'
import styles from './Industries.module.css'

/* Industries index: one card per industry page (content/industries), in the same
 * light style as the rest of the site. */

const PROMISES = [
  'Runs in an environment isolated to you',
  `${CONNECTOR_COUNT} connectors, permissions intact`,
  'Every answer cited and logged',
  'First team live in two weeks',
]

export default function IndustriesClient() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Industries</p>
            <h1 className={styles.h1}>Built for teams whose data cannot go just anywhere.</h1>
            <p className={styles.lede}>
              Every industry page shows the questions, workflows and controls that matter in that sector, on the
              same context layer underneath.
            </p>
            <div className={styles.actions}>
              <Button href="/contact" variant="primary" arrow>Book a demo</Button>
              <Button href="/platform" variant="secondary">See the platform</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" id="all">
        <div className="container">
          <SectionHead eyebrow="By industry" title="Pick your industry." />
          <div className={styles.grid}>
            {industries.map((ind) => (
              <a key={ind.slug} href={`/industries/${ind.slug}`} className={styles.card}>
                <h2 className={styles.cardTitle}>{ind.name}</h2>
                <p className={styles.cardBody}>{ind.hero.lede}</p>
                <ul className={styles.teams}>
                  {ind.teams.map((t) => <li key={t.team}>{t.team}</li>)}
                </ul>
                <span className={styles.more}>See {ind.name.toLowerCase()} <span aria-hidden="true">→</span></span>
              </a>
            ))}
          </div>
          <ul className={styles.promises}>
            {PROMISES.map((p) => (
              <li key={p}>
                <span className={styles.check} aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        title="Your sector is not on the list?"
        body="If your data cannot leave your perimeter, Anvax can run there. Tell us your constraint and we will walk you through a deployment."
        primary={{ label: 'Book a demo', href: '/contact' }}
        secondary={{ label: 'See deployment options', href: '/security#deploy' }}
      />
    </>
  )
}
