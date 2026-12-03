import SectionHead from '@/components/ui/SectionHead'
import Eyebrow from '@/components/ui/Eyebrow'
import CtaSection from '@/components/sections/CtaSection'
import Button from '@/components/ui/Button'
import ConnectorHub from '@/components/connectors/ConnectorHub'
import ConnectorDirectory from '@/components/connectors/ConnectorDirectory'
import { CONNECTOR_COUNT } from '@/content/connectors'
import styles from './Connectors.module.css'

const POINTS = ['Permissions synced at the source', 'Nothing to migrate or copy', 'New connectors built on request']

const STEPS = [
  {
    title: 'Connect',
    body: "An admin approves the connection with the source system's own sign-in. Nothing is migrated or copied out of your tenancy.",
    path: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z',
  },
  {
    title: 'Inherit permissions',
    body: 'Every document keeps the permissions it has at the source, and they are checked again on every query.',
    path: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  },
  {
    title: 'Stay in sync',
    body: 'Changes at the source flow through, so answers reflect what is true now, not last quarter.',
    path: 'M21 12a9 9 0 0 1-15.5 6.2L3 16M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M3 21v-5h5',
  },
]

const AI_TOOLS = [
  { file: 'copilot.svg', name: 'Microsoft 365 Copilot', copy: 'Calls Anvax over MCP to ground its answers in your connected systems.' },
  { file: 'chatgpt.svg', name: 'ChatGPT Enterprise', copy: 'Cites your documents and records instead of guessing from the open web.' },
  { file: 'claude.svg', name: 'Claude', copy: 'Gets live, permissioned access to your systems with nothing extra to build.' },
]

function Check() {
  return (
    <span className={styles.check} aria-hidden="true">
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
    </span>
  )
}

export default function ConnectorsClient() {
  return (
    <>
      {/* Hero: copy + hub picture */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Connectors</p>
              <h1 className={styles.h1}>{CONNECTOR_COUNT} systems in. One governed context out.</h1>
              <p className={styles.lede}>
                Anvax connects the systems you already run, keeps their permissions, and serves one context to
                Anvax Assistant, Anvax Agents and the AI tools your teams use.
              </p>
              <div className={styles.actions}>
                <Button href="/contact" variant="primary" arrow>Book a demo</Button>
                <Button href="#ai-tools" variant="secondary">See AI tools</Button>
              </div>
            </div>
            <ConnectorHub />
          </div>
        </div>
      </section>

      {/* Directory */}
      <section className={`section alt ${styles.directory}`} id="all">
        <div className="container">
          <div className={styles.dirHead}>
            <SectionHead
              eyebrow="All connectors"
              title="Every system, with its permissions intact."
              lede="Pick a category to narrow the list. Every connector feeds Anvax Knowledge and inherits the permissions of its source."
            />
            <ul className={styles.points}>
              {POINTS.map((p) => (
                <li key={p}><Check />{p}</li>
              ))}
            </ul>
          </div>
          <ConnectorDirectory />
        </div>
      </section>

      {/* How a connector works */}
      <section className="section" id="how-it-works">
        <div className="container">
          <SectionHead
            center
            eyebrow="How a connector works"
            title="Connected once. Permissions intact."
            lede="Every connector feeds Anvax Knowledge, the bottom layer of the context layer."
          />
          <div className={styles.steps}>
            {STEPS.map((s) => (
              <div key={s.title} className={styles.step}>
                <span className={styles.stepIcon} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={s.path} /></svg>
                </span>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepBody}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MCP / AI tools (linked from the nav as MCP) */}
      <section className={`section alt ${styles.mcpSection}`} id="ai-tools">
        <div className="container">
          <div className={styles.mcpGrid}>
            <div className={styles.mcpCopy}>
              <Eyebrow>Anvax MCP</Eyebrow>
              <h2 className={styles.h2}>Your context inside the AI tools you already use.</h2>
              <p className={styles.mcpLede}>
                The same {CONNECTOR_COUNT} connectors, the same permissions and the same audit trail, served to
                Copilot, ChatGPT and Claude through MCP. Connect once, use it everywhere.
              </p>
            </div>
            <div className={styles.tools}>
              {AI_TOOLS.map((t) => (
                <div key={t.name} className={styles.tool}>
                  <span className={styles.toolLogo}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/assets/logos/${t.file}`} alt="" width={26} height={26} />
                  </span>
                  <div className={styles.toolText}>
                    <strong>{t.name}</strong>
                    <span>{t.copy}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Request a connector */}
      <CtaSection
        title="Don't see your system?"
        body="New connectors are built on request. Tell us what you run, and we will tell you how fast we can connect it."
        primary={{ label: 'Request a connector', href: '/contact' }}
        secondary={{ label: 'Book a demo', href: '/contact' }}
      />
    </>
  )
}
