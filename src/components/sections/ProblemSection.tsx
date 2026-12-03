import styles from './ProblemSection.module.css'

// Feather-style 24px icon paths (stroke only)
const ICONS = {
  layers: 'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  zap: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15zM20 17v5H6.5A2.5 2.5 0 0 1 4 19.5',
}

const problems = [
  {
    icon: ICONS.layers,
    title: 'Knowledge in silos',
    body: "Spread across dozens of systems, with no single place that knows what's true.",
  },
  {
    icon: ICONS.zap,
    title: 'AI without context',
    body: 'Every tool answers from its own training, so you get generic or wrong answers about your business.',
  },
  {
    icon: ICONS.book,
    title: 'No record',
    body: 'No trail of what any AI tool saw, said, or did with your data.',
  },
]

export default function ProblemSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.eyebrow}>The problem</div>
          <h2 className={styles.title}>
            Your knowledge is in silos. Your AI has no context.
          </h2>
          <p className={styles.lede}>
            Your people use several AI tools, and each one sees a different slice of
            the business, or none of it.
          </p>
        </div>
        <div className={styles.cards}>
          {problems.map(({ icon, title, body }) => (
            <div key={title} className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={icon} /></svg>
              </span>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardBody}>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
