import Button from '@/components/ui/Button'
import styles from './ProductSection.module.css'

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function Svg({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

const ICON = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3',
  bot: 'M12 8V4H8M4 8h16v12H4zM2 14h2M20 14h2M15 13v2M9 13v2',
  code: 'm16 18 6-6-6-6M8 6l-6 6 6 6',
  check: 'M20 6 9 17l-5-5',
}

function Logo({ k, size = 14 }: { k: string; size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/assets/logos/${k}.svg`} alt="" width={size} height={size} className={styles.logo} />
}

/* ── Small product mocks (decorative) ── */
function AskMock() {
  return (
    <div className={styles.mock} aria-hidden="true">
      <div className={styles.q}>
        <Svg d={ICON.search} size={15} />
        <span>Which contracts renew next quarter?</span>
      </div>
      <div className={styles.a}>
        Four contracts renew next quarter. Two auto-renew unless notice is given.<sup>1 2</sup>
      </div>
      <div className={styles.chips}>
        <span className={styles.chip}><Logo k="sharepoint-icon" size={13} />Contracts library</span>
        <span className={styles.chip}><Logo k="salesforce" size={13} />Renewals</span>
      </div>
    </div>
  )
}

function DelegateMock() {
  return (
    <div className={styles.mock} aria-hidden="true">
      <div className={styles.step}>
        <span className={styles.done}><Svg d={ICON.check} size={10} /></span>
        <span>Read the incident and 4 linked threads</span>
      </div>
      <div className={styles.step}>
        <span className={styles.done}><Svg d={ICON.check} size={10} /></span>
        <span>Drafted the Jira follow-up</span>
        <Logo k="jira" />
      </div>
      <div className={`${styles.step} ${styles.stepPending}`}>
        <span className={styles.pending} />
        <span className={styles.grow}>Post the update to Slack</span>
        <span className={styles.approve}>Approve</span>
      </div>
    </div>
  )
}

function McpMock() {
  return (
    <div className={`${styles.mock} ${styles.mcp}`} aria-hidden="true">
      <div className={styles.tools}>
        {['copilot', 'chatgpt', 'claude'].map((k) => (
          <span key={k} className={styles.toolTile}><Logo k={k} size={20} /></span>
        ))}
      </div>
      <span className={styles.dash} />
      <span className={styles.mcpTag}>MCP</span>
      <span className={styles.dash} />
      <span className={styles.mark}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/anvax-icon.png" alt="" width={30} height={30} />
      </span>
    </div>
  )
}

const cards = [
  {
    title: 'Ask',
    icon: ICON.search,
    tone: 'blue',
    body: 'Search and chat with cited answers, grounded in your own systems.',
    mock: <AskMock />,
    links: [
      { label: 'Search', href: '/platform/search' },
      { label: 'Chat', href: '/platform/chat' },
    ],
  },
  {
    title: 'Delegate',
    icon: ICON.bot,
    tone: 'violet',
    body: 'Agents that do recurring work under policy, with a human approval where it matters.',
    mock: <DelegateMock />,
    links: [{ label: 'Agents', href: '/platform/agents' }],
  },
  {
    title: 'Connect any AI',
    icon: ICON.code,
    tone: 'sage',
    body: 'Your context inside Copilot, ChatGPT and Claude, through MCP.',
    mock: <McpMock />,
    links: [{ label: 'Integrations', href: '/integrations' }],
  },
] as const

export default function ProductSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.headRow}>
          <div className={styles.head}>
            <div className={styles.eyebrow}>The product</div>
            <h2 className={styles.h2}>One workspace. Ask, delegate, connect.</h2>
            <p className={styles.lede}>
              Not a chatbot bolted onto a wiki. A working surface that reads your
              systems, answers with citations, and takes action under policy.
            </p>
            <Button href="/platform" variant="secondary" arrow className={styles.headBtn}>
              See the product
            </Button>
          </div>
        </div>

        <div className={styles.cards}>
          {cards.map(({ title, icon, tone, body, mock, links }) => (
            <div key={title} className={styles.card}>
              <div className={styles.cardHead}>
                <span className={`${styles.iconTile} ${styles[tone]}`}><Svg d={icon} size={21} /></span>
                <h3 className={styles.cardTitle}>{title}</h3>
              </div>
              <p className={styles.cardBody}>{body}</p>
              <div className={styles.mockWrap}>{mock}</div>
              <div className={styles.links}>
                {links.map(({ label, href }) => (
                  <a key={label} href={href} className={styles.link}>
                    {label} <Arrow />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
