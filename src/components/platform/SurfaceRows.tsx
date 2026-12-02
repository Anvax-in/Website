import Link from 'next/link'
import type { ReactNode } from 'react'
import styles from './SurfaceRows.module.css'

/* Anvax Workspace, Agents and MCP as alternating rows, each with a small product mock.
   Mocks are decorative (aria-hidden); the copy beside them carries the meaning. */

const P = {
  check: 'M20 6 9 17l-5-5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
}

function Svg({ d, size = 16 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

function Logo({ k, size = 16 }: { k: string; size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/assets/logos/${k}.svg`} alt="" width={size} height={size} className={styles.logo} />
}

function Window({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={styles.window} aria-hidden="true">
      <div className={styles.chrome}>
        <span className={styles.dots}><i /><i /><i /></span>
        <span className={styles.chromeTitle}>{title}</span>
        <span className={styles.governed}>Governed</span>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  )
}

function Source({ n, k, title, meta }: { n: number; k: string; title: string; meta: string }) {
  return (
    <div className={styles.row}>
      <span className={styles.num}>{n}</span>
      <Logo k={k} />
      <span className={styles.grow}>{title}</span>
      <span className={styles.meta}>{meta}</span>
    </div>
  )
}

function Step({ done, text, meta, approve }: { done?: boolean; text: string; meta?: string; approve?: boolean }) {
  return (
    <div className={`${styles.row} ${approve ? styles.rowPending : ''}`}>
      {done ? <span className={styles.done}><Svg d={P.check} size={11} /></span> : <span className={styles.pending} />}
      <span className={styles.grow}>{text}</span>
      {meta && <span className={styles.meta}>{meta}</span>}
      {approve && <span className={styles.approve}>Approve</span>}
    </div>
  )
}

function WorkspaceMock() {
  return (
    <Window title="anvax · workspace">
      <div className={styles.bubble}>Why did dispatch slip last week?</div>
      <div className={styles.answer}>
        <div className={styles.answerHead}>Answer · grounded in 2 sources</div>
        <p>
          A routing change was not reflected in the tracker until two days after it went live.<sup>1</sup> Three
          orders were held for manual confirmation while the new route was validated.<sup>2</sup>
        </p>
      </div>
      <Source n={1} k="jira" title="Routing change ticket" meta="Jira" />
      <Source n={2} k="slack" title="#dispatch thread" meta="Slack" />
      <div className={styles.input}>
        <span>Ask a follow-up</span>
        <span className={styles.send}><Svg d={P.arrow} size={14} /></span>
      </div>
    </Window>
  )
}

function AgentsMock() {
  return (
    <Window title="anvax · agents · weekly renewal review">
      <Step done text="Pulled renewals due in the next 90 days" meta="Salesforce" />
      <Step done text="Checked each against contract terms" meta="SharePoint" />
      <Step done text="Drafted owner summaries" meta="6 drafts" />
      <Step text="Send summaries to account owners" approve />
      <div className={styles.pills}>
        <span className={`${styles.pill} ${styles.pillBlue}`}>Runs every Monday</span>
        <span className={`${styles.pill} ${styles.pillSage}`}>Write actions need approval</span>
      </div>
    </Window>
  )
}

function McpMock() {
  return (
    <Window title="anvax · mcp">
      <div className={styles.mcp}>
        <div className={styles.tools}>
          {[
            ['copilot', 'Microsoft Copilot'],
            ['chatgpt', 'ChatGPT'],
            ['claude', 'Claude'],
          ].map(([k, n]) => (
            <div key={k} className={styles.row}>
              <Logo k={k} size={18} />
              <span className={styles.grow}>{n}</span>
            </div>
          ))}
        </div>
        <div className={styles.link}>
          <span className={styles.dash} />
          <span className={styles.mcpTag}>MCP</span>
          <span className={styles.dash} />
        </div>
        <div className={styles.ctxCard}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/anvax-icon.png" alt="" width={26} height={26} />
          <strong>Anvax context</strong>
          <span>Same permissions, same policy, same audit trail</span>
        </div>
      </div>
    </Window>
  )
}

type Row = {
  tag: string
  title: string
  body: string
  points: string[]
  links: { label: string; href: string }[]
  mock: ReactNode
}

const ROWS: Row[] = [
  {
    tag: 'Anvax Workspace',
    title: 'Search and chat with cited answers.',
    body: 'One place for every team to search across connected systems and ask questions in plain language. Every answer shows the sources it used, so people can check it before they act on it.',
    points: ['Search across every connected system', 'Citations on every claim', 'Results scoped to what each person can open'],
    links: [
      { label: 'See Search', href: '/platform/search' },
      { label: 'See Chat', href: '/platform/chat' },
    ],
    mock: <WorkspaceMock />,
  },
  {
    tag: 'Anvax Agents',
    title: 'Hand off recurring work, with approvals.',
    body: 'Agents run multi-step work across your systems on a schedule, and pause for a person before anything is sent or changed.',
    points: ['Scheduled or triggered runs', 'Human approval on write actions', 'Every step written to the audit trail'],
    links: [{ label: 'See Agents', href: '/platform/agents' }],
    mock: <AgentsMock />,
  },
  {
    tag: 'Anvax MCP',
    title: 'Your context inside the AI tools you already use.',
    body: 'Anvax serves the same governed context to Copilot, ChatGPT and Claude, so you do not have to pick one tool.',
    points: ['One integration for every AI tool', 'Same permissions and policy everywhere', 'No data copied into vendor indexes'],
    links: [{ label: 'See integrations', href: '/integrations' }],
    mock: <McpMock />,
  },
]

export default function SurfaceRows() {
  return (
    <div className={styles.rows}>
      {ROWS.map((r, i) => (
        <div key={r.tag} className={`${styles.item} ${i % 2 ? styles.flip : ''}`}>
          <div className={styles.text}>
            <span className={styles.tag}>{r.tag}</span>
            <h3 className={styles.h3}>{r.title}</h3>
            <p className={styles.p}>{r.body}</p>
            <ul className={styles.points}>
              {r.points.map((pt) => (
                <li key={pt}>
                  <span className={styles.done}><Svg d={P.check} size={11} /></span>
                  {pt}
                </li>
              ))}
            </ul>
            <div className={styles.links}>
              {r.links.map((l) => (
                <Link key={l.href} href={l.href} className={styles.more}>
                  {l.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
          <div className={styles.mockCol}>{r.mock}</div>
        </div>
      ))}
    </div>
  )
}
