/* Connector catalog. Order inside each category is most-used first;
 * the "All" view interleaves categories by that rank. 100 total. */

export const CONNECTOR_CATEGORIES = ['Documents and knowledge', 'Conversations', 'Customers and support', 'Projects and engineering', 'Data and storage', 'Finance, ERP and HR', 'Identity and access', 'Web and files'] as const
export type ConnectorCategory = (typeof CONNECTOR_CATEGORIES)[number]
export type Connector = { name: string; logo: string; category: ConnectorCategory; wide: boolean }

/* Logos that only exist as wordmarks; shown wider so they stay legible. */
const WIDE = new Set(['docusign.svg', 'opentext.svg', 'egnyte.svg', 'zoho.svg', 'tally.png', 'digilocker.svg'])

const BY_CATEGORY: Record<ConnectorCategory, [name: string, file: string][]> = {
  'Documents and knowledge': [
    ['SharePoint', 'sharepoint.svg'],
    ['Google Drive', 'google-drive.svg'],
    ['Microsoft OneDrive', 'microsoft-onedrive.svg'],
    ['Confluence', 'confluence.svg'],
    ['Box', 'box.svg'],
    ['Dropbox', 'dropbox.svg'],
    ['Notion', 'notion.svg'],
    ['DocuSign', 'docusign.svg'],
    ['OpenText', 'opentext.svg'],
    ['Microsoft OneNote', 'microsoft-onenote.svg'],
    ['Google Sites', 'google-sites.svg'],
    ['Egnyte', 'egnyte.svg'],
    ['Guru', 'guru.svg'],
    ['Coda', 'coda.svg'],
    ['GitBook', 'gitbook.svg'],
    ['Canvas LMS', 'canvas-lms.svg'],
    ['Document360', 'document360.png'],
    ['Slab', 'slab.png'],
    ['Outline', 'outline.svg'],
    ['Axero', 'axero.jpeg'],
    ['DigiLocker', 'digilocker.svg'],
  ],
  'Conversations': [
    ['Microsoft Outlook', 'microsoft-outlook.svg'],
    ['Microsoft Teams', 'microsoft-teams.svg'],
    ['Gmail', 'gmail.svg'],
    ['Slack', 'slack.svg'],
    ['Zoom', 'zoom.svg'],
    ['Google Calendar', 'google-calendar.svg'],
    ['Google Chat', 'google-chat.svg'],
    ['Webex', 'webex.svg'],
    ['Email / IMAP', 'email-imap.svg'],
    ['Loom', 'loom.svg'],
    ['Gong', 'gong.svg'],
    ['Fireflies', 'fireflies.webp'],
    ['Fathom', 'fathom.svg'],
  ],
  'Customers and support': [
    ['Salesforce', 'salesforce.svg'],
    ['ServiceNow', 'servicenow.svg'],
    ['Microsoft Dynamics 365', 'microsoft-dynamics-365.svg'],
    ['HubSpot', 'hubspot.svg'],
    ['Zendesk', 'zendesk.svg'],
    ['Intercom', 'intercom.svg'],
    ['Freshdesk', 'freshdesk.svg'],
    ['Freshservice', 'freshservice.png'],
    ['Pipedrive', 'pipedrive.svg'],
    ['Highspot', 'highspot.png'],
    ['Front', 'front.svg'],
    ['Loopio', 'loopio.png'],
  ],
  'Projects and engineering': [
    ['Jira', 'jira.svg'],
    ['GitHub', 'github.svg'],
    ['Jira Service Management', 'jira.svg'],
    ['GitLab', 'gitlab.svg'],
    ['Datadog', 'datadog.svg'],
    ['Asana', 'asana.svg'],
    ['monday.com', 'monday.svg'],
    ['Trello', 'trello.svg'],
    ['Azure DevOps', 'azure-devops.svg'],
    ['PagerDuty', 'pagerduty.svg'],
    ['Figma', 'figma.svg'],
    ['Smartsheet', 'smartsheet.png'],
    ['Bitbucket', 'bitbucket.svg'],
    ['Miro', 'miro.png'],
    ['ClickUp', 'clickup.svg'],
    ['Linear', 'linear.svg'],
    ['ProductBoard', 'productboard.svg'],
    ['TestRail', 'testrail.svg'],
    ['YouTrack', 'youtrack.svg'],
    ['Braintrust', 'braintrust.png'],
  ],
  'Data and storage': [
    ['AWS S3', 'aws-s3.svg'],
    ['Snowflake', 'snowflake-icon.svg'],
    ['Microsoft SQL Server', 'sql-server.svg'],
    ['PostgreSQL', 'postgresql.svg'],
    ['MySQL', 'mysql.svg'],
    ['Oracle Database', 'oracle.svg'],
    ['Google BigQuery', 'bigquery.svg'],
    ['Databricks', 'databricks.svg'],
    ['Power BI', 'power-bi.svg'],
    ['Tableau', 'tableau.svg'],
    ['MongoDB', 'mongodb.svg'],
    ['Elasticsearch', 'elasticsearch.svg'],
    ['Azure Blob Storage', 'azure-blob-storage.svg'],
    ['Google Cloud Storage', 'google-storage.svg'],
    ['Amazon Redshift', 'amazon-redshift.svg'],
    ['Airtable', 'airtable.svg'],
    ['Oracle Storage', 'oracle-storage.svg'],
    ['Cloudflare R2', 'cloudflare-r2.svg'],
  ],
  'Finance, ERP and HR': [
    ['SAP S/4HANA', 'sap.svg'],
    ['Workday', 'workday.svg'],
    ['Oracle Fusion ERP', 'oracle.svg'],
    ['Oracle NetSuite', 'netsuite.svg'],
    ['SAP SuccessFactors', 'sap.svg'],
    ['QuickBooks', 'quickbooks.svg'],
    ['Xero', 'xero.svg'],
    ['Zoho Books', 'zoho.svg'],
    ['Tally', 'tally.png'],
  ],
  'Identity and access': [
    ['Microsoft Entra ID', 'entra-id.svg'],
    ['Active Directory', 'active-directory.svg'],
    ['Okta', 'okta.svg'],
  ],
  'Web and files': [
    ['WordPress', 'wordpress.svg'],
    ['Web Scraper', 'web-scraper.svg'],
    ['File Upload', 'file-upload.svg'],
    ['Wikipedia', 'wikipedia.svg'],
  ],
}

/* Rank = position within its category, normalised, so the All view leads with the best-known name from every category. */
export const connectors: Connector[] = CONNECTOR_CATEGORIES.flatMap((category) =>
  BY_CATEGORY[category].map(([name, file], i, list) => ({ name, logo: `/assets/logos/${file}`, category, wide: WIDE.has(file), rank: (i + 0.5) / list.length })),
).sort((a, b) => a.rank - b.rank || CONNECTOR_CATEGORIES.indexOf(a.category) - CONNECTOR_CATEGORIES.indexOf(b.category))
  .map(({ name, logo, category, wide }) => ({ name, logo, category, wide }))

export const CONNECTOR_COUNT = connectors.length

export const connectorsIn = (category: ConnectorCategory) => connectors.filter((c) => c.category === category)
