import styles from './ProductSection.module.css'

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

const cards = [
  {
    title: 'Ask',
    body: 'Search and chat with cited answers, grounded in your own systems.',
    links: [
      { label: 'Search', href: '/platform/search' },
      { label: 'Chat', href: '/platform/chat' },
    ],
  },
  {
    title: 'Delegate',
    body: 'Agents that do recurring work under policy, with the same guardrails as everything else.',
    links: [{ label: 'Agents', href: '/platform/agents' }],
  },
  {
    title: 'Connect any AI',
    body: 'Your context inside Copilot, ChatGPT and Claude, through MCP.',
    links: [{ label: 'Integrations', href: '/integrations' }],
  },
]

export default function ProductSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.eyebrow}>The product</div>
          <h2 className={styles.h2}>One workspace. Ask, delegate, connect.</h2>
          <p className={styles.lede}>
            Not a chatbot bolted onto a wiki. A working surface that reads your
            systems, answers with citations, and takes action under policy.
          </p>
        </div>

        <div className={styles.cards}>
          {cards.map(({ title, body, links }) => (
            <div key={title} className={styles.card}>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardBody}>{body}</p>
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
