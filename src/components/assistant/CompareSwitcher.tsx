'use client'

import { useState } from 'react'
import AnswerCard from './AnswerCard'
import { EXAMPLES } from './examples'
import styles from './Assistant.module.css'

const CHAT = 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'
const X = 'M18 6 6 18M6 6l12 12'

/* Hero switcher: one tab per team. Each tab shows a general AI chatbot's answer
 * next to Anvax Assistant's answer to the same question. */
export default function CompareSwitcher() {
  const [i, setI] = useState(0)
  const ex = EXAMPLES[i]
  return (
    <div className={styles.switcher}>
      <div className={styles.tabs} role="tablist">
        {EXAMPLES.map((e, k) => (
          <button
            key={e.team}
            type="button"
            role="tab"
            aria-selected={k === i}
            className={`${styles.tab} ${k === i ? styles.tabOn : ''}`}
            onClick={() => setI(k)}
          >
            {e.team}
          </button>
        ))}
      </div>

      <div key={ex.team} className={`${styles.compare} ${styles.fade}`} role="tabpanel" aria-live="polite">
        <div className={styles.generic}>
          <div className={styles.answerHead}>
            <span className={`${styles.disc} ${styles.discXs} ${styles.ink}`} aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={CHAT} /></svg>
            </span>
            <strong className={styles.muted}>A general AI chatbot</strong>
            <span className={styles.noSources}>No sources</span>
          </div>
          <p className={`${styles.question} ${styles.questionMuted}`}>{ex.question}</p>
          <p className={`${styles.reply} ${styles.muted}`}>{ex.generic.answer}</p>
          <ul className={styles.misses}>
            {ex.generic.misses.map((m) => (
              <li key={m}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={X} /></svg>
                {m}
              </li>
            ))}
          </ul>
        </div>

        <span className={styles.vs} aria-hidden="true">vs</span>

        <AnswerCard example={ex} />
      </div>
    </div>
  )
}
