import Eyebrow from './Eyebrow'
import styles from './SectionHead.module.css'

interface SectionHeadProps {
  eyebrow: string
  title?: React.ReactNode
  lede?: React.ReactNode
  dark?: boolean
  center?: boolean
}

export default function SectionHead({ eyebrow, title, lede, dark, center }: SectionHeadProps) {
  return (
    <div className={`${styles.head} ${dark ? styles.dark : ''} ${center ? styles.center : ''}`}>
      <div className={styles.left}>
        <Eyebrow muted={dark}>{eyebrow}</Eyebrow>
        {title && <h2 className={styles.title}>{title}</h2>}
      </div>
      {lede && (
        <div className={styles.right}>
          <p className={styles.lede}>{lede}</p>
        </div>
      )}
    </div>
  )
}
