import type { Metadata } from 'next'
import ConnectorsClient from './ConnectorsClient'

export const metadata: Metadata = {
  title: 'Connectors: 100 systems, one governed context',
  description: 'Connect 100 business systems, from SharePoint and Salesforce to SAP and Okta, with their permissions intact, and give Anvax, Copilot, ChatGPT and Claude the same governed context through MCP.',
  openGraph: { title: 'Connectors: 100 systems, one governed context', description: 'Connect 100 business systems, from SharePoint and Salesforce to SAP and Okta, with their permissions intact, and give Anvax, Copilot, ChatGPT and Claude the same governed context through MCP.', url: 'https://www.anvax.in/connectors' },
  twitter: { card: 'summary_large_image', title: 'Connectors: 100 systems, one governed context', description: 'Connect 100 business systems, from SharePoint and Salesforce to SAP and Okta, with their permissions intact, and give Anvax, Copilot, ChatGPT and Claude the same governed context through MCP.' },
  alternates: { canonical: 'https://www.anvax.in/connectors', languages: { 'x-default': 'https://www.anvax.in/connectors', en: 'https://www.anvax.in/connectors' } },
}

export default function ConnectorsPage() {
  return <ConnectorsClient />
}
