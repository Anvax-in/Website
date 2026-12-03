'use client'

import { useState } from 'react'
import RunCard from './RunCard'
import { RUNS } from './runs'
import shared from '@/components/assistant/Assistant.module.css'
import styles from './Agents.module.css'

const BOT = 'M12 8V4H8M4 8h16v12H4zM2 14h2M20 14h2M15 13v2M9 13v2'
const X = 'M18 6 6 18M6 6l12 12'

/* Same pattern as the Assistant hero's CompareSwitcher: one tab per team,
 * an unsupervised AI agent next to an Anvax agent doing the same job. */
export default function AgentCompare() {
  const [i, setI] = useState(0)
  const run = RUNS[i]
  const u = run.unsupervised
  return (
    <div className={shared.switcher}>
      <span className={shared.switchLabel} id="workflow-switch-label">See an agent run for</span>
      <div className={shared.tabs} role="tablist" aria-labelledby="workflow-switch-label">
        {RUNS.map((r, k) => (
          <button
            key={r.team}
            type="button"
            role="tab"
            aria-selected={k === i}
            className={`${shared.tab} ${k === i ? shared.tabOn : ''}`}
            onClick={() => setI(k)}
          >
            {r.team}
          </button>
        ))}
      </div>

      <div key={run.team} className={`${shared.compare} ${shared.fade}`} role="tabpanel" aria-live="polite">
        <div className={shared.generic}>
          <div className={shared.answerHead}>
            <span className={`${shared.disc} ${shared.discXs} ${shared.ink}`} aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={BOT} /></svg>
            </span>
            <strong className={shared.muted}>An unsupervised AI agent</strong>
            <span className={shared.noSources}>No approval</span>
          </div>
          <p className={`${shared.question} ${shared.questionMuted}`}>{u.request}</p>
          <p className={`${shared.reply} ${shared.muted}`}>Done. Here is what I changed:</p>
          <ul className={styles.actions}>
            {u.actions.map((a) => (
              <li key={a.text}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.logo} alt="" width={18} height={18} />
                {a.text}
              </li>
            ))}
          </ul>
          <ul className={shared.misses}>
            {u.misses.map((m) => (
              <li key={m}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={X} /></svg>
                {m}
              </li>
            ))}
          </ul>
        </div>

        <span className={shared.vs} aria-hidden="true">vs</span>

        <RunCard run={run} />
      </div>
    </div>
  )
}
