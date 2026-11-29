import type { Metadata } from 'next'
import IntegrationsClient from './IntegrationsClient'

export const metadata: Metadata = {
  title: 'Integrations: your systems and your AI tools, connected',
  description: 'Connect 180+ business systems and give Copilot, ChatGPT, Claude and Anvax the same governed company context through MCP.',
  openGraph: { title: 'Integrations: your systems and your AI tools, connected', description: 'Connect 180+ business systems and give Copilot, ChatGPT, Claude and Anvax the same governed company context through MCP.', url: 'https://www.anvax.in/integrations' },
  twitter: { card: 'summary_large_image', title: 'Integrations: your systems and your AI tools, connected', description: 'Connect 180+ business systems and give Copilot, ChatGPT, Claude and Anvax the same governed company context through MCP.' },
  alternates: { canonical: 'https://www.anvax.in/integrations', languages: { 'x-default': 'https://www.anvax.in/integrations', en: 'https://www.anvax.in/integrations' } },
}

export default function IntegrationsPage() {
  return <IntegrationsClient />
}
