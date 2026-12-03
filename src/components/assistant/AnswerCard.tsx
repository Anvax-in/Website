import type { Example } from './examples'
import styles from './Assistant.module.css'

const KEY = 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4'

/* Renders "text [1] more [2]" with the markers as superscripts. */
function Cited({ text }: { text: string }) {
  const parts = text.split(/\s*\[(\d)\]/)
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <sup key={i}>{p}</sup> : <span key={i}>{p}</span>))}
    </>
  )
}

export default function AnswerCard({ example, elevated = true }: { example: Example; elevated?: boolean }) {
  return (
    <div className={`${styles.answer} ${elevated ? styles.elevated : ''}`}>
      <div className={styles.answerHead}>
        <span className={`${styles.disc} ${styles.discXs} ${styles.blue}`} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/anvax-icon.png" alt="" width={18} height={18} />
        </span>
        <strong>Anvax Assistant</strong>
        <span className={styles.scope}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={KEY} /></svg>
          Only what {example.who} can open
        </span>
      </div>
      <p className={styles.question}>{example.question}</p>
      <p className={styles.reply}><Cited text={example.answer} /></p>
      <div className={styles.sources}>
        <span className={styles.sourcesLabel}>Sources</span>
        <ol className={styles.sourceList}>
          {example.sources.map((s, i) => (
            <li key={s.title} className={styles.source}>
              <span className={styles.sourceNum}>{i + 1}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.logo} alt="" width={18} height={18} />
              <span className={styles.sourceTitle}>{s.title}</span>
              <span className={styles.sourceApp}>{s.app}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
