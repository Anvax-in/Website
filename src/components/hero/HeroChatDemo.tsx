'use client'

import { useEffect, useRef, useState } from 'react'
import ChatWindowMock from '@/components/ui/ChatWindowMock'
import styles from './HeroChatDemo.module.css'

interface Prompt {
  chip: string
  question: string
  answer: string[]
  sources: { n: number; title: string; system: string }[]
}

const PROMPTS: Prompt[] = [
  {
    chip: 'Sales',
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
    chip: 'Ops',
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
    chip: 'People',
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

export default function HeroChatDemo() {
  const [active, setActive] = useState(0)
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const id = setInterval(() => {
      setActive((activeRef.current + 1) % PROMPTS.length)
    }, 7000)
    return () => clearInterval(id)
  }, [])

  const prompt = PROMPTS[active]

  return (
    <div className={styles.demo}>
      <div className={styles.chips}>
        {PROMPTS.map((p, i) => (
          <button
            key={p.chip}
            type="button"
            className={`${styles.chip} ${i === active ? styles.chipActive : ''}`}
            onClick={() => setActive(i)}
          >
            {p.chip}
          </button>
        ))}
      </div>

      <div className={styles.row}>
        <div className={styles.chatCol}>
          <ChatWindowMock
            key={prompt.chip}
            label="Anvax · workspace chat"
            question={prompt.question}
            answer={prompt.answer}
            sources={prompt.sources}
          />
        </div>
        <div className={styles.sidePanel}>
          <div className={styles.sidePanelTitle}>This answer</div>
          <p className={styles.sidePanelBody}>
            Permissions checked · 1 identifier redacted · logged
          </p>
        </div>
      </div>
    </div>
  )
}
