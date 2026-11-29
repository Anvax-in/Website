import Image from 'next/image'
import SectionHead from '@/components/ui/SectionHead'
import { logoTiles } from '@/content/connectors'
import styles from './Integrations.module.css'

const aiTools = [
  {
    src: '/compare/copilot-logo.png',
    name: 'Microsoft 365 Copilot',
    copy: 'Microsoft 365 Copilot calls Anvax over MCP to ground its answers in your connected systems, with your permissions respected.',
  },
  {
    src: '/compare/chatgpt-logo.png',
    name: 'ChatGPT Enterprise',
    copy: 'ChatGPT reaches the same governed context through MCP, so it cites your documents and records instead of guessing from the open web.',
  },
  {
    src: '/compare/claude-logo.png',
    name: 'Claude',
    copy: 'Claude connects over MCP for live, permissioned access to your systems, no separate integration to build or maintain.',
  },
]

export default function IntegrationsClient() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.lattice} aria-hidden="true" />
        <div className="container">
          <div className={styles.heroInner}>
            <p className={styles.heroEyebrow}>Integrations</p>
            <h1 className={styles.heroH1}>
              Your systems and your AI tools, connected.
            </h1>
            <p className={styles.heroLede}>
              Connect your business systems once, with their permissions intact, and
              serve the same governed context to Anvax and to the AI tools your teams
              already use, Copilot, ChatGPT, and Claude, through MCP.
            </p>
          </div>
        </div>
      </section>

      {/* Connected business systems */}
      <section className="section" id="connected-systems">
        <div className="container">
          <SectionHead
            eyebrow="Connected systems"
            title="Connected business systems"
            lede="60 of the 180+ systems Anvax connects to, shown here. Enterprise connectors, cloud storage, messaging, code platforms, and regional packs ship pre-connected, with source permissions intact."
          />
          <div className={styles.logoGrid}>
            {logoTiles.map((tile) => (
              <div key={tile.name} className={styles.logoTile}>
                <Image src={tile.src} alt={tile.name} width={48} height={48} className={styles.logoImg} style={{ objectFit: 'contain' }} />
                <span className={styles.logoName}>{tile.name}</span>
                <span className={styles.logoKind}>{tile.kind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI tools */}
      <section className="section alt" id="ai-tools">
        <div className="container">
          <SectionHead
            eyebrow="AI tools"
            title="Works with the AI tools you already use"
            lede="Anvax exposes the same governed context layer to any MCP-compatible AI tool. Connect once, and every assistant your teams already use gets grounded, permissioned answers."
          />
          <div className={styles.toolGrid}>
            {aiTools.map((tool) => (
              <div key={tool.name} className={styles.toolCard}>
                <div className={styles.toolLogoWrap}>
                  <Image src={tool.src} alt={tool.name} width={28} height={28} className={styles.toolLogo} />
                </div>
                <h3 className={styles.toolName}>{tool.name}</h3>
                <p className={styles.toolCopy}>{tool.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
