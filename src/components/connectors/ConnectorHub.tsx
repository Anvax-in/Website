import { CONNECTOR_COUNT } from '@/content/connectors'
import styles from './ConnectorHub.module.css'

/* Hero picture: systems in on the left, Anvax Knowledge in the middle,
 * Anvax surfaces and MCP clients out on the right. Decorative; the
 * directory below is the accessible list. */

const ROWS: [label: string, logos: [name: string, file: string][]][] = [
  ['Documents', [['SharePoint', 'sharepoint.svg'], ['Google Drive', 'google-drive.svg'], ['OneDrive', 'microsoft-onedrive.svg'], ['Confluence', 'confluence.svg']]],
  ['Conversations', [['Outlook', 'microsoft-outlook.svg'], ['Teams', 'microsoft-teams.svg'], ['Gmail', 'gmail.svg'], ['Slack', 'slack.svg']]],
  ['Customers', [['Salesforce', 'salesforce.svg'], ['ServiceNow', 'servicenow.svg'], ['Dynamics 365', 'microsoft-dynamics-365.svg'], ['HubSpot', 'hubspot.svg']]],
  ['Engineering', [['Jira', 'jira.svg'], ['GitHub', 'github.svg'], ['Datadog', 'datadog.svg'], ['GitLab', 'gitlab.svg']]],
  ['Data', [['AWS S3', 'aws-s3.svg'], ['Snowflake', 'snowflake-icon.svg'], ['SQL Server', 'sql-server.svg'], ['PostgreSQL', 'postgresql.svg']]],
  ['ERP and IAM', [['SAP', 'sap.svg'], ['Workday', 'workday.svg'], ['Entra ID', 'entra-id.svg'], ['Okta', 'okta.svg']]],
]

const SURFACES = [
  { name: 'Anvax Assistant', tone: 'blue', path: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
  { name: 'Anvax Agents', tone: 'violet', path: 'M12 8V4H8M4 8h16v12H4zM2 14h2M20 14h2M15 13v2M9 13v2' },
]
const CLIENTS = [
  { name: 'Copilot', file: 'copilot.svg' },
  { name: 'ChatGPT', file: 'chatgpt.svg' },
  { name: 'Claude', file: 'claude.svg' },
]

export default function ConnectorHub() {
  return (
    <div className={styles.hub} aria-hidden="true">
      <div className={styles.sources}>
        {ROWS.map(([label, logos]) => (
          <div key={label} className={styles.row}>
            <span className={styles.rowLabel}>{label}</span>
            <div className={styles.tiles}>
              {logos.map(([name, file]) => (
                <span key={name} className={styles.tile} title={name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/logos/${file}`} alt="" width={20} height={20} />
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <span className={styles.wire} />

      <div className={styles.core}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/anvax-icon.png" alt="" width={44} height={44} />
        <strong>Anvax Knowledge</strong>
        <span>{CONNECTOR_COUNT} sources · permissions kept</span>
      </div>

      <span className={styles.wire} />

      <div className={styles.outs}>
        {SURFACES.map((s) => (
          <div key={s.name} className={styles.out}>
            <span className={`${styles.outIcon} ${styles[s.tone]}`}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={s.path} /></svg>
            </span>
            {s.name}
          </div>
        ))}
        {CLIENTS.map((c) => (
          <div key={c.name} className={styles.out}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/assets/logos/${c.file}`} alt="" width={22} height={22} />
            {c.name}
            <span className={styles.mcp}>MCP</span>
          </div>
        ))}
      </div>
    </div>
  )
}
