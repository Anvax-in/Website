import type { Run } from './runs'
import shared from '@/components/assistant/Assistant.module.css'
import styles from './Agents.module.css'

const BOT = 'M12 8V4H8M4 8h16v12H4zM2 14h2M20 14h2M15 13v2M9 13v2'
const CLOCK = 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2'
const CHECK = 'M20 6 9 17l-5-5'
const LINK = 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71'

function Svg({ d, size = 14, stroke = 2 }: { d: string; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

/* An agent run: trigger, steps across systems, a proposed action waiting for a named approver. */
export default function RunCard({ run, elevated = true }: { run: Run; elevated?: boolean }) {
  return (
    <div className={`${shared.answer} ${elevated ? shared.elevated : ''}`}>
      <div className={shared.answerHead}>
        <span className={`${shared.disc} ${shared.discXs} ${shared.violet}`} aria-hidden="true"><Svg d={BOT} size={15} /></span>
        <strong>{run.name}</strong>
        <span className={styles.trigger}><Svg d={CLOCK} size={12} />{run.trigger}</span>
      </div>

      <ol className={styles.steps}>
        {run.steps.map((s) => (
          <li key={s.text} className={styles.step}>
            <span className={styles.done}><Svg d={CHECK} size={11} stroke={3.2} /></span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.logo} alt="" width={18} height={18} />
            <span className={styles.stepText}>{s.text}</span>
            <span className={styles.stepApp}>{s.app}</span>
          </li>
        ))}
      </ol>

      <div className={styles.approval}>
        <span className={styles.waiting}>Waiting for approval</span>
        <p className={styles.proposal}>{run.proposal}</p>
        <div className={styles.approvalRow}>
          <span className={styles.approver}>Approver: <strong>{run.approver}</strong></span>
          <span className={styles.fakeBtns} aria-hidden="true">
            <span className={styles.approveBtn}>Approve</span>
            <span className={styles.rejectBtn}>Reject</span>
          </span>
        </div>
      </div>

      <span className={styles.logged}><Svg d={LINK} size={12} />Every step written to the audit trail</span>
    </div>
  )
}
