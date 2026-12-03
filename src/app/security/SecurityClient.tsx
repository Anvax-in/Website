import Button from '@/components/ui/Button'
import CtaSection from '@/components/sections/CtaSection'
import SectionHead from '@/components/ui/SectionHead'
import FAQSection from '@/components/sections/FAQSection'
import ComplianceBadgeWall from '@/components/ui/ComplianceBadgeWall'
import styles from './Security.module.css'

/* Security & governance. Direction C (rings hero).
 * /platform/governance redirects to #governance. The FAQ is the homepage FAQ, shared. */

const ICON = {
  home: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  link: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',
  cloud: 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z',
  server: 'M4 3h16v6H4zM4 15h16v6H4zM8 6h.01M8 18h.01',
  lock: 'M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2zM7 11V7a5 5 0 0 1 10 0v4',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  key: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 1 1-7.8 7.8 5.5 5.5 0 0 1 7.8-7.8zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM3 3l18 18',
  policy: 'M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6zM9 12l2 2 4-4',
  gate: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  doc: 'M4 3h12l4 4v14H4zM8 12h8M8 16h5M8 8h4',
  cpu: 'M4 4h16v16H4zM9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3',
  check: 'M20 6 9 17l-5-5',
  download: 'M12 3v12M7 10l5 5 5-5M5 21h14',
}

function Svg({ d, size = 20, stroke = 2 }: { d: string; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

const PILLARS = [
  { title: 'Deployment', body: 'Managed cloud, your cloud or a sovereign partner, or on-prem. Always isolated to you, always in your region.', icon: ICON.home, tone: 'blue', href: '#deploy' },
  { title: 'Anvax Guard', body: 'Eight layers of Anvax Guard enforce permissions, PII rules, policy and approvals on every query.', icon: ICON.shield, tone: 'sage', href: '#guard' },
  { title: 'Audit and governance', body: 'A hash-chained audit trail of every query, answer and action, ready for your auditors.', icon: ICON.link, tone: 'violet', href: '#governance' },
] as const

const TIERS = [
  { title: 'Managed cloud', body: 'A dedicated environment, isolated to you, in the region you choose. Nothing to operate.', points: ['Dedicated and isolated', 'Any region', '99.9% uptime SLA'], icon: ICON.cloud },
  { title: 'Your cloud or sovereign', body: 'Deployed into your AWS, Azure or GCP account, or with a sovereign cloud partner.', points: ['Your account, your network', 'Customer-managed keys', 'Data residency by design'], icon: ICON.home },
  { title: 'On-prem or air-gapped', body: 'The full product on your hardware, with no outbound connection at all.', points: ['Your data centre', 'Offline model serving', 'Signed update bundles'], icon: ICON.server },
]

const LAYERS = [
  { n: '01', title: 'Encrypted transport', body: 'TLS 1.3 on every hop, and per-tenant encryption keys at rest.', icon: ICON.lock },
  { n: '02', title: 'Identity', body: 'SSO through SAML or OIDC, and SCIM provisioning, before anything runs.', icon: ICON.user },
  { n: '03', title: 'Permissions', body: 'Every document is checked against the source system at query time, so a revoked permission applies on the next query.', icon: ICON.key },
  { n: '04', title: 'PII redaction', body: 'Personal, payment and health data is removed before the model sees it. Every redaction is logged.', icon: ICON.eye },
  { n: '05', title: 'Policy', body: 'Workspace rules decide what the AI may answer and act on. Out-of-scope requests stop here.', icon: ICON.policy },
  { n: '06', title: 'Runtime protection', body: 'User input is kept apart from system instructions, so prompt injection cannot rewrite the rules. On-prem, the model has no path out.', icon: ICON.shield },
  { n: '07', title: 'Action approval', body: 'Write actions are off by default. When enabled, each one waits for a named person to approve it.', icon: ICON.gate },
  { n: '08', title: 'Audit chain', body: 'Every step is written to a hash-chained, append-only log before the next one runs.', icon: ICON.link },
]

const STATS = [
  { num: '8', label: 'Defence layers, from transport to audit chain' },
  { num: 'P95 < 1.4s', label: 'End-to-end, including the model call and audit write' },
  { num: '99.9%', label: 'Uptime SLA on the managed cloud' },
  { num: 'Every query', label: 'Written to the audit trail, with no exceptions' },
]

const GOVERNANCE = [
  { title: 'Audit trail', body: 'Every query, retrieved document, model call, approval and action, in a hash-chained, append-only log. Export it on a schedule for your auditors.', icon: ICON.link, tone: 'blue' },
  { title: 'Policy engine', body: 'Admins set what each workspace may retrieve, generate and act on, with PII rules, model limits and connector scope. No code deploy, no vendor call.', icon: ICON.policy, tone: 'sage' },
  { title: 'Human approval', body: 'Agents propose; people approve. Write actions stay off until an admin turns them on, and each one waits for a named sign-off.', icon: ICON.gate, tone: 'violet' },
  { title: 'Evidence packs', body: 'Each control maps to SOC 2, ISO 27001, ISO 42001, GDPR, the EU AI Act, DORA and NIST AI RMF, with what implements it and how to test it.', icon: ICON.doc, tone: 'ink' },
] as const


const ASKS = [
  { who: 'The CISO asks', q: 'What can the AI actually reach?', a: 'Only what the signed-in user can already open. Permissions are checked against the source on every query, so a revoked permission applies on the next one.' },
  { who: 'Legal asks', q: 'If a regulator asks what the AI said and why, can we answer?', a: 'Yes. The audit log records the user, the documents and versions retrieved, the model, the answer and every approval.' },
  { who: 'The auditor asks', q: 'Show me a control, not a slide.', a: 'Each control names the component that implements it and how to test it. We would rather you test it than trust it.' },
]

const RING_TAGS = [
  { label: 'Permissions checked', cls: 'tagA' },
  { label: 'PII removed', cls: 'tagB' },
  { label: 'Actions approved', cls: 'tagC' },
  { label: 'Every step logged', cls: 'tagD' },
] as const

function Check() {
  return (
    <span className={styles.check} aria-hidden="true">
      <Svg d={ICON.check} size={10} stroke={3.4} />
    </span>
  )
}

export default function SecurityClient() {
  return (
    <>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Security and governance</p>
              <h1 className={styles.h1}>Governance isn&apos;t a feature. It&apos;s the foundation.</h1>
              <p className={styles.lede}>
                Anvax runs in an environment isolated to you. Anvax Guard wraps the model in eight layers of
                control on every query, and every step is written to an audit trail you own.
              </p>
              <div className={styles.actions}>
                <Button href="/contact" variant="primary" arrow>Book a security review</Button>
                <Button href="/contact" variant="secondary">Architecture report</Button>
              </div>
            </div>

            <div className={styles.rings} aria-hidden="true">
              <div className={styles.ringOuter} />
              <span className={`${styles.ringLabel} ${styles.ringLabelOuter}`}>Isolated environment · your region</span>
              <div className={styles.ringMid} />
              <span className={`${styles.ringLabel} ${styles.ringLabelMid}`}>Anvax Guard · 8 layers</span>
              <div className={styles.core}>
                <Svg d={ICON.cpu} size={30} stroke={1.8} />
                <strong>The model</strong>
                <span>Treated as untrusted</span>
              </div>
              {RING_TAGS.map((t) => (
                <span key={t.label} className={`${styles.ringTag} ${styles[t.cls]}`}>{t.label}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Three pillars ── */}
      <section className={styles.pillarBand}>
        <div className="container">
          <div className={styles.pillars}>
            {PILLARS.map((p) => (
              <a key={p.title} href={p.href} className={styles.pillar}>
                <span className={`${styles.disc} ${styles[p.tone]}`}><Svg d={p.icon} size={22} /></span>
                <h2 className={styles.pillarTitle}>{p.title}</h2>
                <p className={styles.body}>{p.body}</p>
                <span className={styles.more}>Read more <span aria-hidden="true">→</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Deployment ── */}
      <section className={`section ${styles.anchor}`} id="deploy">
        <div className="container">
          <SectionHead
            center
            eyebrow="Deployment"
            title="Three ways to deploy. One product."
            lede="Every option runs the full product, isolated to you, in the region you choose."
          />
          <div className={styles.tiers}>
            {TIERS.map((t) => (
              <div key={t.title} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={`${styles.disc} ${styles.blue}`}><Svg d={t.icon} size={22} /></span>
                </div>
                <h3 className={styles.cardTitle}>{t.title}</h3>
                <p className={styles.body}>{t.body}</p>
                <ul className={styles.points}>
                  {t.points.map((pt) => <li key={pt}><Check />{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Anvax Guard ── */}
      <section className={`section alt ${styles.band} ${styles.anchor}`} id="guard">
        <div className="container">
          <div className={styles.guardGrid}>
            <SectionHead
              eyebrow="Anvax Guard"
              title="Anvax Guard: eight layers, in order, on every query."
              lede="The model is treated as untrusted; the controls sit around it. It never sees a document the user could not open, or data your policy keeps out."
            />
            <ol className={styles.layers}>
              {LAYERS.map((l) => (
                <li key={l.n} className={styles.layer}>
                  <span className={styles.layerName}>
                    <span className={`${styles.disc} ${styles.discSm} ${styles.sage}`}><Svg d={l.icon} size={17} /></span>
                    <strong>{l.title}</strong>
                  </span>
                  <span className={styles.layerBody}>{l.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={styles.statsBand}>
        <div className="container">
          <div className={styles.stats}>
            {STATS.map((s) => (
              <div key={s.num} className={styles.stat}>
                <strong>{s.num}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Audit and governance ── */}
      <section className={`section ${styles.anchor}`} id="governance">
        <div className="container">
          <div className={styles.govCopy}>
            <SectionHead
              eyebrow="Audit and governance"
              title="Everything the AI does is written down."
              lede="Audit, policy and approvals are wired into the request path for Anvax Assistant, Anvax Agents and every AI tool on MCP. They are on from day one and cannot be switched off by code, by the model or by a misconfigured connector."
            />
            <div className={styles.govCards}>
              {GOVERNANCE.map((g) => (
                <div key={g.title} className={styles.card}>
                  <span className={`${styles.disc} ${styles[g.tone]}`}><Svg d={g.icon} size={22} /></span>
                  <h3 className={styles.cardTitle}>{g.title}</h3>
                  <p className={styles.body}>{g.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section className={styles.certBand} id="certifications">
        <div className="container">
          <SectionHead eyebrow="Certifications" title="Certified, and mapped to what you report on." />
          <ComplianceBadgeWall oneLine />
        </div>
      </section>

      {/* ── Reviewer questions ── */}
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Reviewers" title="What your reviewers will ask." />
          <div className={styles.asks}>
            {ASKS.map((a) => (
              <div key={a.who} className={styles.card}>
                <span className={styles.askWho}>{a.who}</span>
                <h3 className={styles.askQ}>{a.q}</h3>
                <p className={styles.body}>{a.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ: the shared homepage FAQ ── */}
      <FAQSection />

      {/* ── CTA ── */}
      <CtaSection
        title="Ready for your security team to review us?"
        body="Get the architecture report and DPA, send us your questionnaire, and we will walk your team through a live deployment."
        primary={{ label: 'Book a security review', href: '/contact' }}
        secondary={{ label: 'Request the architecture report', href: '/contact' }}
      />
    </>
  )
}
