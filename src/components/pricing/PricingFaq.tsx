import { faqs, faqSourcesNote } from '@/lib/pricing'
import IndustryFaq from '@/components/industries/IndustryFaq'
import styles from './PricingFaq.module.css'

export default function PricingFaq(): JSX.Element {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <div className={styles.eyebrow}>FAQ</div>
            <h2 className={styles.h2}>Questions about pricing.</h2>
            <p className={styles.more}>Something else? <a href="/contact">Talk to us <span aria-hidden="true">→</span></a></p>
          </div>
          <IndustryFaq items={faqs} />
        </div>
        <p className={styles.sourcesNote}>{faqSourcesNote}</p>
      </div>
    </section>
  )
}
