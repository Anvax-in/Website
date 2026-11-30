import styles from './ProblemSection.module.css'

const problems = [
  {
    title: 'Knowledge in silos',
    body: "Spread across dozens of systems, with no single place that knows what's true.",
  },
  {
    title: 'AI without context',
    body: 'Every tool answers from its own training, so you get generic or wrong answers about your business.',
  },
  {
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
          {problems.map(({ title, body }) => (
            <div key={title} className={styles.card}>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardBody}>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
