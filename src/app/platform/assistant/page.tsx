import type { Metadata } from 'next'
import CtaSection from '@/components/sections/CtaSection'
import Button from '@/components/ui/Button'
import SectionHead from '@/components/ui/SectionHead'
import CompareSwitcher from '@/components/assistant/CompareSwitcher'
import { CONNECTOR_COUNT } from '@/content/connectors'
import styles from '@/components/assistant/Assistant.module.css'

const ogImageUrl = `https://www.anvax.in/api/og?title=${encodeURIComponent('Assistant')}&label=${encodeURIComponent('Anvax Platform')}`
const TITLE = 'Anvax Assistant: ask anything, get answers you can check'
const DESC = 'Ask in plain language and get answers from all your connected systems, only from what you are allowed to open, with every sentence cited to its source.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: { title: TITLE, description: DESC, url: 'https://www.anvax.in/platform/assistant', images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Anvax Assistant' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [ogImageUrl] },
  alternates: { canonical: 'https://www.anvax.in/platform/assistant', languages: { 'x-default': 'https://www.anvax.in/platform/assistant', en: 'https://www.anvax.in/platform/assistant' } },
}


const ICON = {
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
  quote: 'M3 21c3 0 7-1 7-8V5H3v7h4c0 4-2 6-4 6zM14 21c3 0 7-1 7-8V5h-7v7h4c0 4-2 6-4 6z',
  x: 'M18 6 6 18M6 6l12 12',
  key: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4',
  plug: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
}
function Svg({ d, size = 22, stroke = 2 }: { d: string; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

const SEARCH_LOGOS = ['sharepoint', 'google-drive', 'salesforce', 'slack', 'microsoft-teams', 'confluence', 'jira', 'snowflake-icon', 'zendesk', 'microsoft-outlook']

const TRUST = [
  { title: 'Every claim cited', body: 'Each sentence links to the exact document, message or record it came from, so anyone can check it in one click.', icon: ICON.quote, tone: 'blue' },
  { title: '“Not found” beats a guess', body: "If the answer isn't in your systems, the Assistant says so instead of inventing one.", icon: ICON.x, tone: 'ink' },
  { title: 'Permissions, every time', body: 'It only reads what you can already open. Ask the same question as an intern and as the CFO, and you get different answers.', icon: ICON.key, tone: 'sage' },
  { title: 'Wherever you work', body: 'Use it in Anvax, or get the same cited answers inside Copilot, ChatGPT and Claude through MCP.', icon: ICON.plug, tone: 'violet' },
] as const

const TOOLS = [
  { file: 'copilot.svg', name: 'Copilot' },
  { file: 'chatgpt.svg', name: 'ChatGPT' },
  { file: 'claude.svg', name: 'Claude' },
  { file: 'slack.svg', name: 'Slack' },
  { file: 'microsoft-teams.svg', name: 'Teams' },
]

export default function AssistantPage() {
  return (
    <>
      {/* ── Hero: headline, then team tabs that swap a general AI answer vs Anvax Assistant ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Anvax Assistant</p>
            <h1 className={styles.h1}>Ask anything.<br />Get answers you can check.</h1>
            <p className={styles.lede}>
              A general AI can tell you how things usually work. Anvax Assistant reads your own systems, only what
              you are allowed to open, and shows you exactly where every sentence came from.
            </p>
            <div className={styles.actions}>
              <Button href="/contact" variant="primary" arrow>Book a demo</Button>
              <Button href="/connectors" variant="secondary">See connectors</Button>
            </div>
          </div>
          <CompareSwitcher />
        </div>
      </section>


      {/* ── How it works ── */}
      <section className="section" id="how-it-works">
        <div className="container">
          <SectionHead
            center
            eyebrow="How it works"
            title="One question. Every system. Only what you can see."
            lede="The Assistant runs on the context layer: Knowledge to find it, Intelligence to understand it, Guard to keep it within the rules."
          />
          <div className={styles.steps}>
            <div className={styles.card}>
              <span className={`${styles.disc} ${styles.blue}`}><Svg d={ICON.chat} /></span>
              <h3 className={styles.cardTitle}>1 · You ask</h3>
              <p className={styles.body}>In Anvax, Slack or Teams, or in Copilot, ChatGPT and Claude through MCP.</p>
            </div>
            <div className={styles.card}>
              <span className={`${styles.disc} ${styles.sage}`}><Svg d={ICON.search} /></span>
              <h3 className={styles.cardTitle}>2 · Anvax searches {CONNECTOR_COUNT} systems</h3>
              <div className={styles.logoRow} aria-hidden="true">
                {SEARCH_LOGOS.map((k) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={k} src={`/assets/logos/${k}.svg`} alt="" width={24} height={24} />
                ))}
              </div>
              <p className={styles.body}>Permissions are checked at the source, so it only reads what you can open.</p>
            </div>
            <div className={styles.card}>
              <span className={`${styles.disc} ${styles.violet}`}><Svg d={ICON.quote} /></span>
              <h3 className={styles.cardTitle}>3 · You get a cited answer</h3>
              <p className={styles.body}>Every sentence points to its source. No source, no answer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Answers you can trust ── */}
      <section className={`section alt ${styles.band}`} id="trust">
        <div className="container">
          <div className={styles.trustGrid}>
            <SectionHead
              eyebrow="Answers you can trust"
              title="Grounded, cited and permission-aware."
              lede="The Assistant never answers from the open web or from what another user can see."
            />
            <div className={styles.trustCards}>
              {TRUST.map((t) => (
                <div key={t.title} className={styles.card}>
                  <span className={`${styles.disc} ${styles[t.tone]}`}><Svg d={t.icon} /></span>
                  <h3 className={styles.cardTitle}>{t.title}</h3>
                  <p className={styles.body}>{t.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.toolStrip}>
            <div>
              <strong>Ask from where you already work.</strong>
              <span>The same cited answers, inside the tools your teams use every day.</span>
            </div>
            <ul className={styles.tools}>
              {TOOLS.map((t) => (
                <li key={t.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/logos/${t.file}`} alt="" width={20} height={20} />
                  {t.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA (blue gradient, shared with the other capability pages) ── */}
      <CtaSection
        title="See it answer a question from your own systems."
        body="Connect one team's systems and ask your real questions. Live in two weeks."
        primary={{ label: 'Book a demo', href: '/contact' }}
        secondary={{ label: 'See connectors', href: '/connectors' }}
      />
    </>
  )
}
