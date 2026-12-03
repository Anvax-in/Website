import type { Metadata } from 'next'
import CtaSection from '@/components/sections/CtaSection'
import Button from '@/components/ui/Button'
import SectionHead from '@/components/ui/SectionHead'
import AgentCompare from '@/components/agents/AgentCompare'
import { CONNECTOR_COUNT } from '@/content/connectors'
import styles from '@/components/assistant/Assistant.module.css'

/* Same layout as /platform/assistant on purpose: the two product pages are a pair. */

const ogImageUrl = `https://www.anvax.in/api/og?title=${encodeURIComponent('Agents')}&label=${encodeURIComponent('Anvax Platform')}`
const TITLE = 'Anvax Agents: agents do the work, people approve it'
const DESC = 'Agents that work across your connected systems on a schedule or trigger, act only within the actions you allow, and wait for a named person to approve every change.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: { title: TITLE, description: DESC, url: 'https://www.anvax.in/platform/agents', images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Anvax Agents' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [ogImageUrl] },
  alternates: { canonical: 'https://www.anvax.in/platform/agents', languages: { 'x-default': 'https://www.anvax.in/platform/agents', en: 'https://www.anvax.in/platform/agents' } },
}


const ICON = {
  bot: 'M12 8V4H8M4 8h16v12H4zM2 14h2M20 14h2M15 13v2M9 13v2',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
  gate: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  lock: 'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4',
  link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  gauge: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  x: 'M18 6 6 18M6 6l12 12',
}
function Svg({ d, size = 22, stroke = 2 }: { d: string; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

const WORK_LOGOS = ['salesforce', 'servicenow', 'jira', 'zendesk', 'netsuite', 'okta', 'slack', 'microsoft-teams', 'sharepoint', 'microsoft-outlook']

const GUARDRAILS = [
  { title: 'Only the actions you allow', body: 'Each agent gets an explicit list of actions, such as create a task or post an alert. Nothing outside it can run, and that is enforced by the platform, not by the model.', icon: ICON.list, tone: 'blue' },
  { title: 'Writes wait for a person', body: 'Changes to your systems are off by default. When enabled, each one waits for a named approver, and the approval is recorded.', icon: ICON.gate, tone: 'violet' },
  { title: 'Same permissions as people', body: 'An agent reads only what its owner is allowed to open, checked at the source on every step.', icon: ICON.lock, tone: 'sage' },
  { title: 'Every step on record', body: 'Trigger, reads, proposal, approval and outcome, all in the hash-chained audit trail. Spend has hard limits per agent.', icon: ICON.link, tone: 'ink' },
] as const

const STARTS = [
  { file: 'salesforce.svg', name: 'Salesforce' },
  { file: 'servicenow.svg', name: 'ServiceNow' },
  { file: 'jira.svg', name: 'Jira' },
  { file: 'zendesk.svg', name: 'Zendesk' },
  { file: 'slack.svg', name: 'Slack' },
]

export default function AgentsPage() {
  return (
    <>
      {/* ── Hero: headline, then team tabs that swap an unsupervised agent vs an Anvax agent ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Anvax Agents</p>
            <h1 className={styles.h1}>Agents do the work. People approve it.</h1>
            <p className={styles.lede}>
              Anvax Agents work across your systems on a schedule or a trigger, using only what they are allowed to
              open. When it is time to change something, they propose it and wait for a named person to approve.
            </p>
            <div className={styles.actions}>
              <Button href="/contact" variant="primary" arrow>Book a demo</Button>
              <Button href="/platform/assistant" variant="secondary">See Assistant</Button>
            </div>
          </div>
          <AgentCompare />
        </div>
      </section>


      {/* ── How it works ── */}
      <section className="section" id="how-it-works">
        <div className="container">
          <SectionHead
            center
            eyebrow="How it works"
            title="A trigger. The work. Your approval."
            lede="Agents run on the context layer: Knowledge to find what they need, Intelligence to understand it, Guard to keep every step within the rules."
          />
          <div className={styles.steps}>
            <div className={styles.card}>
              <span className={`${styles.disc} ${styles.blue}`}><Svg d={ICON.clock} /></span>
              <h3 className={styles.cardTitle}>1 · Something starts it</h3>
              <p className={styles.body}>A schedule, or an event such as a new ticket, a new invoice or a change in a record.</p>
            </div>
            <div className={styles.card}>
              <span className={`${styles.disc} ${styles.sage}`}><Svg d={ICON.search} /></span>
              <h3 className={styles.cardTitle}>2 · It works across {CONNECTOR_COUNT} systems</h3>
              <div className={styles.logoRow} aria-hidden="true">
                {WORK_LOGOS.map((k) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={k} src={`/assets/logos/${k}.svg`} alt="" width={24} height={24} />
                ))}
              </div>
              <p className={styles.body}>Reading, matching and drafting, with permissions checked at the source on every step.</p>
            </div>
            <div className={styles.card}>
              <span className={`${styles.disc} ${styles.violet}`}><Svg d={ICON.gate} /></span>
              <h3 className={styles.cardTitle}>3 · A person approves the change</h3>
              <p className={styles.body}>The agent proposes; a named approver says yes or no. Either way, it is on the record.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Guardrails ── */}
      <section className={`section alt ${styles.band}`} id="guardrails">
        <div className="container">
          <div className={styles.trustGrid}>
            <SectionHead
              eyebrow="Agents you can trust"
              title="Useful on day one. Never out of bounds."
              lede="Every agent runs inside the same Anvax Guard layers as the Assistant."
            />
            <div className={styles.trustCards}>
              {GUARDRAILS.map((g) => (
                <div key={g.title} className={styles.card}>
                  <span className={`${styles.disc} ${styles[g.tone]}`}><Svg d={g.icon} /></span>
                  <h3 className={styles.cardTitle}>{g.title}</h3>
                  <p className={styles.body}>{g.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.toolStrip}>
            <div>
              <strong>Agents work in the systems you already run.</strong>
              <span>No new tools to adopt. Agents read and propose changes where the work already lives.</span>
            </div>
            <ul className={styles.tools}>
              {STARTS.map((t) => (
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
        title="See Agents run on your own workflows."
        body="Pick one workflow. We will have an agent running on it, with your approvals, in two weeks."
        primary={{ label: 'Book a demo', href: '/contact' }}
        secondary={{ label: 'See Assistant', href: '/platform/assistant' }}
      />
    </>
  )
}
