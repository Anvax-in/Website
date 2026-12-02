import styles from './HeroSection.module.css'
import HeroSearchDemo from '@/components/hero/HeroSearchDemo'
import SilkFlock from '@/components/hero/SilkFlock'

export default function HeroSection() {
  return (
    <header className={styles.hero}>
      <div className={styles.lattice} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.top}>
          {/* ── Copy block ── */}
          <div className={styles.copy}>
            <h1 className={styles.h1}>
              Context that understands your business
            </h1>
            <p className={styles.lede}>
              Anvax connects your systems and gives every AI tool the right answer with sources, under your rules, inside your cloud.
            </p>
            <div className={styles.ctaRow}>
              <a href="/contact" className={styles.btnPrimary}>
                Book a 20-minute walkthrough <span className={styles.arrow}>→</span>
              </a>
              <a href="/platform" className={styles.btnGhost}>
                Take the product tour
              </a>
            </div>
            <p className={styles.tagline}>
              Runs in your VPC, your sovereign cloud, or fully air-gapped. No data
              leaves your tenancy.
            </p>
          </div>

          <div className={styles.animSlot}>
            <SilkFlock className={styles.anim} />
          </div>
        </div>

        <div className={styles.demoWrap}>
          <HeroSearchDemo />
        </div>
      </div>
    </header>
  )
}
