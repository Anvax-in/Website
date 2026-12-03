'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './HeroSearchDemo.module.css'

/* Connectors shown as tiles under the search bar */
const CONNECTORS = [
  { id: 'salesforce', name: 'Salesforce', logo: '/assets/logos/salesforce.svg' },
  { id: 'gmail', name: 'Gmail', logo: '/assets/logos/gmail.svg' },
  { id: 'sharepoint', name: 'SharePoint', logo: '/assets/logos/sharepoint-icon.svg' },
  { id: 'slack', name: 'Slack', logo: '/assets/logos/slack.svg' },
  { id: 'jira', name: 'Jira', logo: '/assets/logos/jira.svg' },
  { id: 'zendesk', name: 'Zendesk', logo: '/assets/logos/zendesk.svg' },
  { id: 'snowflake', name: 'Snowflake', logo: '/assets/logos/snowflake-icon.svg' },
  { id: 'box', name: 'Box', logo: '/assets/logos/box.svg' },
  { id: 'confluence', name: 'Confluence', logo: '/assets/logos/confluence-icon.svg' },
  { id: 'gdrive', name: 'Google Drive', logo: '/assets/logos/google-drive.svg' },
]

/* Example questions the bar types out, in order. Answers are illustrative. */
const QUESTIONS = [
  {
    team: 'Sales',
    q: 'What did we agree in our last enterprise renewal?',
    hits: ['salesforce', 'gmail', 'sharepoint'],
    a: 'A 3-year term with volume pricing, with last year’s rate locked for the first 12 months.',
  },
  {
    team: 'Operations',
    q: 'Why did dispatch slip last week?',
    hits: ['jira', 'slack', 'snowflake'],
    a: 'A routing change reached the tracker two days late, so three orders were held for manual checks.',
  },
  {
    team: 'Support',
    q: 'Which customers raised the same billing issue this month?',
    hits: ['zendesk', 'salesforce', 'slack'],
    a: 'Four accounts reported duplicate invoices after the plan change, all on the annual tier.',
  },
  {
    team: 'Finance',
    q: 'Which vendor contracts renew next quarter?',
    hits: ['sharepoint', 'box', 'salesforce'],
    a: 'Four vendor contracts renew next quarter, and two of them auto-renew unless notice is given.',
  },
]

/* Timing (ms) */
const TYPE_MS = 38
const AFTER_TYPE = 350
const SCAN_STEP = 140
const AFTER_SCAN = 250
const HOLD = 3800
const CLEAR = 450

type Phase = 'typing' | 'scanning' | 'answer' | 'clearing'

export default function HeroSearchDemo() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [qi, setQi] = useState(0)
  const [typed, setTyped] = useState(0)
  const [scan, setScan] = useState(-1) // index of the tile being scanned
  const [phase, setPhase] = useState<Phase>('typing')
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(false)

  const Q = QUESTIONS[qi]

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Reduced motion: show the first question in its finished state, no animation.
  useEffect(() => {
    if (!reduced) return
    setTyped(QUESTIONS[0].q.length)
    setScan(CONNECTORS.length)
    setPhase('answer')
  }, [reduced])

  // The timeline: typing -> scanning -> answer -> clearing -> next question
  useEffect(() => {
    if (!visible || reduced) return
    let t: ReturnType<typeof setTimeout>
    if (phase === 'typing') {
      if (typed < Q.q.length) t = setTimeout(() => setTyped((n) => n + 1), TYPE_MS)
      else t = setTimeout(() => { setScan(0); setPhase('scanning') }, AFTER_TYPE)
    } else if (phase === 'scanning') {
      if (scan < CONNECTORS.length) t = setTimeout(() => setScan((n) => n + 1), SCAN_STEP)
      else t = setTimeout(() => setPhase('answer'), AFTER_SCAN)
    } else if (phase === 'answer') {
      t = setTimeout(() => setPhase('clearing'), HOLD)
    } else {
      t = setTimeout(() => {
        setQi((i) => (i + 1) % QUESTIONS.length)
        setTyped(0)
        setScan(-1)
        setPhase('typing')
      }, CLEAR)
    }
    return () => clearTimeout(t)
  }, [visible, reduced, phase, typed, scan, Q.q.length])

  const searched = phase !== 'typing'
  const done = phase === 'answer' || phase === 'clearing'

  return (
    <div ref={rootRef} className={`${styles.demo} ${phase === 'clearing' ? styles.clearing : ''}`}>
      <div className={styles.row}>
        {/* Search bar */}
        <div className={styles.bar}>
          <svg className={styles.barIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3" />
          </svg>
          <span className={styles.team}>{Q.team}</span>
          <span className={styles.query} aria-live="polite">
            {Q.q.slice(0, typed)}
            {phase === 'typing' && <span className={styles.caret} aria-hidden="true" />}
          </span>
          <span className={`${styles.ask} ${searched ? styles.askOn : ''}`} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </span>
        </div>

        {/* Connectors searched: logos only */}
        <ul className={styles.tiles} aria-label="Connected systems">
          {CONNECTORS.map((c, i) => {
            const isHit = Q.hits.includes(c.id)
            const scanning = phase === 'scanning' && i === scan
            const passed = searched && i < scan
            const lit = (passed || done) && isHit
            const dim = (passed || done) && !isHit
            return (
              <li
                key={c.id}
                title={c.name}
                className={`${styles.tile} ${scanning ? styles.scanning : ''} ${lit ? styles.lit : ''} ${dim ? styles.dim : ''}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.logo} alt={c.name} width={16} height={16} />
                {lit && (
                  <span className={styles.tick} aria-hidden="true">
                    <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
