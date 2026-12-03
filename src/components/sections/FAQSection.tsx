import IndustryFaq from '@/components/industries/IndustryFaq'
import styles from './FAQSection.module.css'

const faqs = [
  {
    q: 'Do we have to replace Copilot or ChatGPT?',
    a: "No. Anvax gives the tools you already use the context they're missing.",
  },
  {
    q: 'Where does our data go?',
    a: 'In your tenancy. Documents, embeddings, and inference traces are written to storage you own, in the region you choose. Anvax has no shared data plane and no cross-tenant index.',
  },
  {
    q: 'Which models can we use?',
    a: 'Open-weight models self-hosted alongside the workspace, or your own commercial gateway if you already hold that contract. Model access is gated per role.',
  },
  {
    q: 'How long does a pilot take?',
    a: 'One team and one workflow, live in two weeks.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function FAQSection() {
  return (
    <section className={styles.section}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <div className={styles.inner}>
        <div className={styles.layout}>
          <div>
            <div className={styles.eyebrow}>FAQ</div>
            <h2 className={styles.h2}>The questions your security team asks first.</h2>
            <p className={styles.more}>
              Something else?{' '}
              <a href="/contact" className={styles.moreLink}>
                Talk to us <span aria-hidden="true">→</span>
              </a>
            </p>
          </div>
          <IndustryFaq items={faqs} />
        </div>
      </div>
    </section>
  )
}
