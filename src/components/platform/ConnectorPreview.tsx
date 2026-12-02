import Button from '@/components/ui/Button'
import styles from './ConnectorPreview.module.css'

/* A short taste of the catalog; the full list lives on /integrations. */
const FEATURED = [
  ['Google Drive', 'google-drive'], ['SharePoint', 'sharepoint-icon'], ['Confluence', 'confluence-icon'], ['Notion', 'notion'],
  ['Slack', 'slack'], ['Microsoft Teams', 'microsoft-teams'], ['Gmail', 'gmail'], ['Salesforce', 'salesforce'],
  ['HubSpot', 'hubspot'], ['Zendesk', 'zendesk'], ['Jira', 'jira'], ['Snowflake', 'snowflake-icon'],
]

export default function ConnectorPreview() {
  return (
    <div className={styles.wrap}>
      <ul className={styles.grid}>
        {FEATURED.map(([name, k]) => (
          <li key={k} className={styles.tile}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/assets/logos/${k}.svg`} alt="" width={32} height={32} />
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <div className={styles.cta}>
        <Button href="/integrations" variant="primary" arrow>
          See all connectors
        </Button>
      </div>
    </div>
  )
}
