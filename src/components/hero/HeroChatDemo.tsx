'use client'

import { useEffect, useState } from 'react'
import styles from './HeroChatDemo.module.css'

interface Prompt {
  question: string
  answer: string[]
  sources: { n: number; title: string; system: string }[]
}

const PROMPTS: Prompt[] = [
  {
    question: 'What did we agree in our last enterprise renewal?',
    answer: [
      "The current renewal is a 3-year term with volume-based pricing, locked at last year's rate for the first 12 months.",
      'Support SLA was upgraded to priority tier at no additional cost, and renewal auto-notice is set 90 days out.',
    ],
    sources: [
      { n: 1, title: 'Renewal opportunity', system: 'Salesforce' },
      { n: 2, title: 'Negotiation email thread', system: 'Gmail' },
      { n: 3, title: 'Signed order form', system: 'PDF' },
    ],
  },
  {
    question: 'Why did dispatch slip last week?',
    answer: [
      "Dispatch slipped because a routing change wasn't reflected in the tracker until two days after it went live.",
      'Three orders were held for manual confirmation while the new route was validated.',
    ],
    sources: [
      { n: 1, title: 'Order record', system: 'ERP' },
      { n: 2, title: 'Dispatch thread', system: 'Slack' },
      { n: 3, title: 'Delivery tracker', system: 'Excel' },
    ],
  },
  {
    question: "What's our travel policy for client visits?",
    answer: [
      'Client-visit travel requires manager approval above economy class and must be booked through the approved travel partner.',
      'Same-day return is expected within a 150km radius unless the client meeting runs past 6pm.',
    ],
    sources: [
      { n: 1, title: 'Travel & expense policy', system: 'SharePoint' },
      { n: 2, title: 'Approved grade and route', system: 'Workday' },
    ],
  },
]

const navItems = [
  {
    label: 'Search',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0" />
      </svg>
    ),
  },
  {
    label: 'Chat',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    label: 'Agents',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 8V4H8M2 4h20M20 4v16M4 4v16M2 20h20M9 12h6M9 16h6" />
      </svg>
    ),
  },
  {
    label: 'Audit trail',
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 12l2 2 4-4M5 3h14v18l-4-2-3 2-3-2-4 2z" />
      </svg>
    ),
  },
]

const connectors = [
  { name: 'SharePoint', logo: '/assets/logos/sharepoint.svg' },
  { name: 'Confluence', logo: '/assets/logos/confluence.svg' },
  { name: 'Snowflake', logo: '/assets/logos/snowflake.svg' },
  { name: 'Salesforce', logo: '/assets/logos/salesforce.svg' },
  { name: 'Slack', logo: '/assets/logos/slack.svg' },
]

const metaRows = [
  { label: 'Permissions checked', sub: 'Scoped to your entitlements' },
  { label: 'PII redacted', sub: '1 identifier removed' },
  { label: 'Logged', sub: 'Written to the audit trail' },
]

export default function HeroChatDemo() {
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    if (mq.matches) return

    const id = setInterval(() => {
      setActive((a) => (a + 1) % PROMPTS.length)
    }, 6500)
    return () => clearInterval(id)
  }, [])

  const prompt = PROMPTS[active]

  return (
    <div className={styles.mock}>
      <div className={styles.mockBar}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.mockBrand}>anvax · workspace chat</span>
        <span className={styles.governed}>
          <span className={styles.governedDot} />
          Governed
        </span>
      </div>

      <div className={`${styles.mockGrid} ${reduced ? styles.static : ''}`} key={reduced ? 'static' : active}>
        {/* Left nav */}
        <div className={styles.mockSidebar}>
          <div className={styles.mockSectionLabel}>Workspace</div>
          {navItems.map(({ label, icon }) => (
            <div key={label} className={label === 'Chat' ? styles.mockNavActive : styles.mockNav}>
              {icon}
              {label}
            </div>
          ))}

          <div className={styles.mockSectionLabel} style={{ marginTop: 18 }}>
            Connected
          </div>
          <div className={styles.mockConnectors}>
            {connectors.map(({ name, logo }) => (
              <div key={name} className={styles.mockConnector}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={logo} alt="" role="presentation" width="15" height="15" className={styles.mockLogo} />
                {name}
              </div>
            ))}
          </div>
          <div className={styles.mockSidebarFooter}>5 of 80+ connectors · in region</div>
        </div>

        {/* Center: chat */}
        <div className={styles.mockCenter}>
          <div className={styles.mockChatRow}>
            <span className={`${styles.mockChatBubble} ${styles.crType}`}>{prompt.question}</span>
            <span className={styles.mockCaret} aria-hidden="true" />
          </div>

          <div className={styles.mockAnswer}>
            <div className={styles.mockAnswerLabel}>Answer · grounded in {prompt.sources.length} sources</div>
            {prompt.answer.map((para, i) => (
              <p key={i} className={styles.mockAnswerText}>
                {para}
                <sup>{i + 1}</sup>
              </p>
            ))}
          </div>

          <div className={styles.mockResults}>
            {prompt.sources.map(({ n, title, system }) => (
              <div key={n} className={styles.mockResult}>
                <span className={styles.mockResultN}>{n}</span>
                <span className={styles.mockResultTitle}>{title}</span>
                <span className={styles.mockResultRef}>{system}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right metadata panel */}
        <div className={styles.mockRight}>
          <div className={styles.mockSectionLabel}>This answer</div>
          <div className={styles.mockMeta}>
            {metaRows.map(({ label, sub }, i) => (
              <div
                key={label}
                className={`${styles.mockMetaRow} ${styles.crMeta}`}
                style={{ animationDelay: `${3.3 + i * 0.25}s` }}
              >
                <span className={styles.mockMetaDot} />
                <span className={styles.mockMetaText}>
                  {label}
                  <br />
                  <span className={styles.mockMetaSub}>{sub}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
