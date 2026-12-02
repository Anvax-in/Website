import styles from './BeforeAfterSection.module.css'

const TOOLS = [
  { id: 'copilot', name: 'Copilot', today: 'Sees Microsoft 365 only' },
  { id: 'chatgpt', name: 'ChatGPT', today: 'Sees what people paste' },
  { id: 'claude', name: 'Claude', today: 'Sees nothing' },
]

const SYSTEMS = ['sharepoint-icon', 'slack', 'salesforce', 'jira', 'snowflake-icon', 'google-drive', 'zendesk']

function Logos({ dim }: { dim?: boolean }) {
  return (
    <span className={`${styles.logos} ${dim ? styles.logosDim : ''}`}>
      {SYSTEMS.map((k) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={k} src={`/assets/logos/${k}.svg`} alt="" width={18} height={18} />
      ))}
    </span>
  )
}

export default function BeforeAfterSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.eyebrow}>Before and after</div>
          <h2 className={styles.title}>Every AI tool. One shared context.</h2>
          <p className={styles.lede}>
            Connect your systems once. Copilot, ChatGPT and Claude then answer from the same
            permission-aware context, under your rules.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={`${styles.panel} ${styles.before}`}>
            <div className={styles.panelHead}>
              <h3 className={styles.panelTitle}>Today</h3>
              <span className={`${styles.pill} ${styles.pillGray}`}>Fragmented</span>
            </div>
            <ul className={styles.rows}>
              {TOOLS.map((t) => (
                <li key={t.id} className={styles.row}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/logos/${t.id}.svg`} alt="" width={22} height={22} />
                  <span className={styles.tool}>{t.name}</span>
                  <span className={styles.seesBad}>{t.today}</span>
                </li>
              ))}
            </ul>
            <div className={styles.foot}>
              <Logos dim />
              <span className={styles.footMuted}>disconnected</span>
            </div>
          </div>

          <div className={`${styles.panel} ${styles.after}`}>
            <div className={styles.panelHead}>
              <h3 className={styles.panelTitle}>With Anvax</h3>
              <span className={`${styles.pill} ${styles.pillSage}`}>One context layer</span>
            </div>
            <ul className={styles.rows}>
              {TOOLS.map((t) => (
                <li key={t.id} className={styles.row}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/logos/${t.id}.svg`} alt="" width={22} height={22} />
                  <span className={styles.tool}>{t.name}</span>
                  <span className={styles.seesGood}>Permission-aware context</span>
                </li>
              ))}
            </ul>
            <div className={styles.foot}>
              <Logos />
              <span className={styles.footGood}>connected once, permissions intact</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
