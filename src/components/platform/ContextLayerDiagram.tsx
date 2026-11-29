import Image from 'next/image'
import { logoTiles } from '@/content/connectors'
import styles from './ContextLayerDiagram.module.css'

const topRow = [
  { name: 'Anvax Workspace', sub: 'Search, chat, assistants' },
  { name: 'Anvax Agents', sub: 'Recurring work' },
]

const toolLogos = [
  { src: '/compare/copilot-logo.png', alt: 'Copilot' },
  { src: '/compare/claude-logo.png', alt: 'Claude' },
  { src: '/compare/chatgpt-logo.png', alt: 'ChatGPT' },
]

const contextRow = [
  { name: 'Knowledge', sub: 'Docs, email, tickets' },
  { name: 'Model', sub: 'Entities, relationships' },
  { name: 'Guard', sub: 'Permissions, audit' },
]

const connectorSample = logoTiles.slice(0, 10)

export default function ContextLayerDiagram() {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.boundary}>
          <span className={styles.boundaryLabel}>Runs inside your cloud</span>

          <div className={styles.topRow}>
            {topRow.map((item) => (
              <div key={item.name} className={styles.topCard}>
                <div className={styles.topCardName}>{item.name}</div>
                <div className={styles.topCardSub}>{item.sub}</div>
              </div>
            ))}
            <div className={`${styles.topCard} ${styles.topCardEmphasis}`}>
              <div className={styles.topCardName}>Your AI tools</div>
              <div className={styles.topCardSub}>Copilot, Claude, ChatGPT, via MCP</div>
              <div className={styles.toolLogos}>
                {toolLogos.map((logo) => (
                  <Image
                    key={logo.alt}
                    src={logo.src}
                    alt={logo.alt}
                    width={20}
                    height={20}
                    className={styles.toolLogo}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className={styles.contextBand}>
            <span className={styles.contextLabel}>Anvax Context</span>
            <div className={styles.contextGrid}>
              {contextRow.map((item) => (
                <div key={item.name} className={styles.contextCard}>
                  <div className={styles.contextCardName}>{item.name}</div>
                  <div className={styles.contextCardSub}>{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.connectorRow}>
          {connectorSample.map((tile) => (
            <div key={tile.name} className={styles.connectorTile}>
              <span className={styles.connectorLine} aria-hidden="true" />
              <Image
                src={tile.src}
                alt={tile.name}
                width={28}
                height={28}
                className={styles.connectorLogo}
                style={{ objectFit: 'contain' }}
              />
              <span className={styles.connectorName}>{tile.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
