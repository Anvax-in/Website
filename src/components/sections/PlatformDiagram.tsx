'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './PlatformDiagram.module.css'

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const LOGO = (f: string) => `/assets/logos/${f}`

const surfaces = [
  { name: 'Anvax Workspace', desc: 'Search and chat for every team.', color: 'var(--blue-600)', tint: 'var(--blue-100)', icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3' },
  { name: 'Anvax Agents', desc: 'Agents that get work done.', color: 'var(--violet-600)', tint: 'var(--violet-100)', icon: 'M12 8V4H8M4 8h16v12H4zM2 14h2M20 14h2M15 13v2M9 13v2' },
  {
    name: 'Anvax MCP', desc: 'Your context inside', color: 'var(--sage-600)', tint: 'var(--sage-100)', icon: 'M16 18l6-6-6-6M8 6l-6 6 6 6',
    tools: [
      { name: 'Microsoft Copilot', logo: LOGO('copilot.svg') },
      { name: 'ChatGPT', logo: LOGO('chatgpt.svg') },
      { name: 'Claude', logo: LOGO('claude.svg') },
    ],
  },
]

const knowItems = [
  { label: 'Hybrid retrieval', icon: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6' },
  { label: 'Permission-aware', icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
  { label: 'Real-time sync', icon: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z' },
  { label: 'Cited answers', icon: 'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z' },
]

const guardItems = ['Threat detection', 'PII redaction', 'Policy guardrails', 'Audit trail']

const connectors = [
  ['Google Drive', 'google-drive.svg'], ['SharePoint', 'sharepoint-icon.svg'], ['Confluence', 'confluence-icon.svg'], ['Jira', 'jira.svg'],
  ['Slack', 'slack.svg'], ['Microsoft Teams', 'microsoft-teams.svg'], ['Gmail', 'gmail.svg'], ['Salesforce', 'salesforce.svg'],
  ['HubSpot', 'hubspot.svg'], ['Zendesk', 'zendesk.svg'], ['Freshdesk', 'freshdesk.svg'], ['GitHub', 'github.svg'],
  ['GitLab', 'gitlab.svg'], ['Notion', 'notion.svg'], ['Linear', 'linear.svg'], ['Asana', 'asana.svg'],
  ['Box', 'box.svg'], ['Dropbox', 'dropbox.svg'], ['Snowflake', 'snowflake-icon.svg'], ['Amazon S3', 'aws-s3.svg'],
].map(([name, file]) => ({ name, logo: LOGO(file) }))

/* ------------------------------------------------------------------ */
/*  Intelligence map geometry (drawn on an 800 x 220 canvas, scaled)   */
/* ------------------------------------------------------------------ */

const MAP_W = 800
const MAP_H = 220

type Side = { outer: [string, number][]; mid: [string, number]; inner: [string, number][] }
type Pill = { label: string; cx: number; cy: number; w: number; strong: boolean }
type Ghost = { path: string; x: number; y: number }

const PEOPLE: Side = { outer: [['Work habits', 92], ['Ownership', 88]], mid: ['Expertise', 84], inner: [['Roles', 64], ['Teams', 64]] }
const BUSINESS: Side = { outer: [['Contracts', 88], ['Resources', 90]], mid: ['Workflows', 88], inner: [['Accounts', 80], ['Projects', 78]] }

function buildMap() {
  const pills: Pill[] = []
  const links: string[] = []
  const ghosts: Ghost[] = []

  const side = (D: Side, dir: -1 | 1) => {
    const X = (x: number) => (dir < 0 ? x : MAP_W - x)
    const jx = 302
    const innerR = 288
    const innerMax = Math.max(D.inner[0][1], D.inner[1][1])
    const midR = innerR - innerMax - 20
    const midW = D.mid[1]
    const midC = midR - midW / 2
    const midL = midR - midW
    const outR = midL - 10

    ;[60, 160].forEach((y, i) => {
      const bend = y < 110 ? 82 : 138
      const [lab, w] = D.inner[i]
      pills.push({ label: lab, cx: X(innerR - w / 2), cy: y, w, strong: true })
      links.push(`M${X(innerR)} ${y} C${X(innerR + 12)} ${y} ${X(jx)} ${bend} ${X(jx)} 110`)
      links.push(`M${X(innerR - w)} ${y} C${X(innerR - w - 10)} ${y} ${X(midR)} ${bend} ${X(midR)} 110`)
      const [olab, ow] = D.outer[i]
      pills.push({ label: olab, cx: X(outR - ow / 2), cy: y, w: ow, strong: false })
      links.push(`M${X(outR)} ${y} C${X(outR + 8)} ${y} ${X(midL)} ${bend} ${X(midL)} 110`)
    })
    pills.push({ label: D.mid[0], cx: X(midC), cy: 110, w: midW, strong: true })
    links.push(`M${X(jx)} 110 L${X(316)} 110`)

    // dashed "still discovering" branches
    const d = dir
    const mL = X(midL)
    ghosts.push({ path: `M${mL} 110 L${mL + d * 30} 110`, x: mL + d * 30, y: 110 })
    const ol0 = X(outR - D.outer[0][1])
    const ol1 = X(outR - D.outer[1][1])
    ghosts.push({ path: `M${ol0 + d * 14} 45 C${ol0 + d * 8} 30 ${ol0 + d * 2} 22 ${ol0 - d * 6} 12`, x: ol0 - d * 6, y: 12 })
    ghosts.push({ path: `M${ol1 + d * 14} 175 C${ol1 + d * 8} 190 ${ol1 + d * 2} 198 ${ol1 - d * 6} 208`, x: ol1 - d * 6, y: 208 })
    const ic0 = X(innerR - D.inner[0][1] / 2)
    const ic1 = X(innerR - D.inner[1][1] / 2)
    ghosts.push({ path: `M${ic0} 45 C${ic0} 32 ${ic0 + d * 8} 22 ${ic0 + d * 20} 14`, x: ic0 + d * 20, y: 14 })
    ghosts.push({ path: `M${ic1} 175 C${ic1} 188 ${ic1 + d * 8} 198 ${ic1 + d * 20} 206`, x: ic1 + d * 20, y: 206 })
  }

  side(PEOPLE, -1)
  side(BUSINESS, 1)
  return { pills, links, ghosts }
}

const MAP = buildMap()

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function PlatformDiagram({ showHead = true }: { showHead?: boolean } = {}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const mapWrapRef = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  const [scale, setScale] = useState(1)
  const [wrapW, setWrapW] = useState(MAP_W)

  // scale the intelligence map to its panel (no horizontal scroll)
  useEffect(() => {
    const el = mapWrapRef.current
    if (!el) return
    const update = () => {
      const w = el.clientWidth
      setWrapW(w)
      setScale(Math.min(1.08, w / MAP_W))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // run the (subtle) animations only while the section is on screen
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={styles.section} aria-labelledby={showHead ? 'platform-heading' : undefined} aria-label={showHead ? undefined : 'Anvax platform architecture'}>
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.inner}>
        {showHead && (
        <div className={styles.head}>
          <p className={styles.eyebrow}>The Anvax platform</p>
          <h2 id="platform-heading" className={styles.h2}>Context that understands your business</h2>
          <p className={styles.lede}>
            Your knowledge is spread across dozens of systems, and every AI tool sees a different slice of it. Anvax
            connects it once, inside your cloud, so every tool gets the same right answer.
          </p>
        </div>
        )}

        <div
          ref={rootRef}
          className={`${styles.diagram} ${live ? styles.live : ''}`}
          role="img"
          aria-label="Anvax architecture. Anvax Workspace, Anvax Agents and Anvax MCP sit on the Anvax context layer: Anvax Knowledge, Anvax Intelligence, which connects people and business context, and Anvax Guard. It connects to more than 80 business systems."
        >
          {/* Application layer */}
          <div className={styles.surfaces}>
            {surfaces.map((s) => (
              <div key={s.name} className={`${styles.card} ${styles.surface}`}>
                <div className={styles.surfaceIcon} style={{ background: s.tint }} aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ stroke: s.color }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon} /></svg>
                </div>
                <div className={styles.minw0}>
                  <div className={styles.surfaceName}>{s.name}</div>
                  <div className={styles.surfaceDesc}>
                    {s.desc}
                    {s.tools && (
                      <span className={styles.tools}>
                        {s.tools.map((t) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img key={t.name} src={t.logo} alt={t.name} title={t.name} width={16} height={16} />
                        ))}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* connector: application -> context */}
          <div className={styles.busTop} aria-hidden="true">
            <span style={{ left: '16.667%', top: 0, height: 16 }} className={styles.v} />
            <span style={{ left: '50%', top: 0, height: 16 }} className={styles.v} />
            <span style={{ left: '83.333%', top: 0, height: 16 }} className={styles.v} />
            <span style={{ left: '16.667%', right: '16.667%', top: 16 }} className={styles.h} />
            <span style={{ left: '50%', top: 16, bottom: 0 }} className={styles.v} />
            <span className={styles.busDot} style={{ top: 30 }} />
          </div>

          {/* Context layer */}
          <div className={styles.contextBox}>
            <span className={styles.contextTag}>Anvax context layer</span>
            <div className={styles.panels}>
              {/* Knowledge */}
              <div className={`${styles.panel} ${styles.knowledge}`}>
                <div className={styles.panelTitle}>Anvax Knowledge</div>
                <div className={styles.panelDesc}>Every source,<br />always in sync.</div>
                <div className={`${styles.rule} ${styles.ruleBlue}`} />
                <ul className={styles.list}>
                  {knowItems.map((k) => (
                    <li key={k.label}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ stroke: 'var(--blue-600)' }} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={k.icon} /></svg>
                      {k.label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Intelligence */}
              <div className={`${styles.card} ${styles.intel}`}>
                <div className={styles.intelBg} aria-hidden="true" />
                <svg className={styles.intelNet} aria-hidden="true" width="100%" height="100%">
                  <g style={{ stroke: 'var(--line-faint)', fill: 'var(--line-faint)' }} strokeWidth="1">
                    <line x1="3%" y1="10%" x2="10%" y2="4%" /><line x1="10%" y1="4%" x2="17%" y2="12%" /><line x1="3%" y1="10%" x2="8%" y2="20%" /><line x1="8%" y1="20%" x2="17%" y2="12%" />
                    <line x1="84%" y1="6%" x2="91%" y2="14%" /><line x1="91%" y1="14%" x2="98%" y2="5%" /><line x1="84%" y1="6%" x2="88%" y2="22%" /><line x1="88%" y1="22%" x2="91%" y2="14%" />
                    <circle cx="3%" cy="10%" r="2" /><circle cx="10%" cy="4%" r="2" /><circle cx="17%" cy="12%" r="2" /><circle cx="8%" cy="20%" r="2" />
                    <circle cx="84%" cy="6%" r="2" /><circle cx="91%" cy="14%" r="2" /><circle cx="98%" cy="5%" r="2" /><circle cx="88%" cy="22%" r="2" />
                  </g>
                </svg>
                <div className={styles.intelHead}>
                  <div className={styles.panelTitle}>Anvax Intelligence</div>
                  <div className={styles.panelDesc}>Grounds AI in how your business works.</div>
                </div>
                <div ref={mapWrapRef} className={styles.mapWrap} style={{ height: Math.round(MAP_H * scale) }}>
                  <div
                    className={styles.map}
                    style={{ width: MAP_W, height: MAP_H, transform: `scale(${scale})`, marginLeft: Math.max(0, (wrapW - MAP_W * scale) / 2) }}
                  >
                    <svg aria-hidden="true" width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`} className={styles.mapSvg}>
                      <g fill="none" style={{ stroke: 'var(--line-faint)' }} strokeWidth="1.3" strokeLinecap="round">
                        {MAP.links.map((d, i) => <path key={i} d={d} />)}
                      </g>
                      <g fill="none" style={{ stroke: 'var(--line-faint)' }} strokeWidth="1.2" strokeDasharray="3 4">
                        {MAP.ghosts.map((g, i) => <path key={i} className={styles.ghost} d={g.path} />)}
                      </g>
                      <g style={{ fill: 'var(--blue-600)' }}>
                        {MAP.ghosts.map((g, i) => <circle key={i} className={styles.gdot} cx={g.x} cy={g.y} r="3.5" />)}
                      </g>
                      <g style={{ fill: 'var(--ink-500)' }}>
                        <circle cx="302" cy="110" r="3" /><circle cx="498" cy="110" r="3" />
                      </g>
                    </svg>
                    <div className={`${styles.circle} ${styles.people}`} />
                    <div className={`${styles.circle} ${styles.business}`} />
                    <span className={styles.circleLabel} style={{ left: 352, color: 'var(--blue-700)' }}>People</span>
                    <span className={styles.circleLabel} style={{ left: 448, color: 'var(--sage-700)' }}>Business</span>
                    {MAP.pills.map((p) => (
                      <span
                        key={p.label}
                        className={styles.pill}
                        style={{ left: p.cx, top: p.cy, width: p.w, marginLeft: -p.w / 2, fontWeight: p.strong ? 600 : 500 }}
                      >
                        {p.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Guard */}
              <div className={`${styles.panel} ${styles.guard}`}>
                <div className={styles.panelTitle}>Anvax Guard</div>
                <div className={styles.panelDesc}>Your rules,<br />on every answer.</div>
                <div className={`${styles.rule} ${styles.ruleSage}`} />
                <ul className={styles.list}>
                  {guardItems.map((g) => (
                    <li key={g}>
                      <span className={styles.tick} aria-hidden="true">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" style={{ stroke: 'var(--paper)' }} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                      </span>
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* connector: context -> systems */}
          <div className={styles.busBottom} aria-hidden="true">
            <span style={{ left: '50%', top: 0, bottom: 0 }} className={styles.v} />
            <span className={styles.busDot} style={{ top: 18, animationDelay: '1s' }} />
          </div>

          {/* Your systems */}
          <div className={`${styles.card} ${styles.systems}`}>
            <div className={styles.sysGrid}>
              {connectors.map((c) => (
                <div key={c.name} className={styles.sysTile} title={c.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.logo} alt={c.name} />
                </div>
              ))}
              <div className={`${styles.sysTile} ${styles.sysMore}`} title="80+ connectors">
                <strong>80+</strong>
                <span>connectors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
