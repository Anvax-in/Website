import type { Metadata } from 'next'
import SecurityClient from './SecurityClient'

export const metadata: Metadata = {
  title: 'Security and deployment: Anvax runs inside your cloud',
  description: "Run Anvax in our cloud, your AWS or Azure account, or on-premises. Every source's permissions respected, sensitive data redacted, every query logged.",
  openGraph: { title: 'Security and deployment: Anvax runs inside your cloud', description: "Run Anvax in our cloud, your AWS or Azure account, or on-premises. Every source's permissions respected, sensitive data redacted, every query logged.", url: 'https://www.anvax.in/security' },
  twitter: { card: 'summary_large_image', title: 'Security and deployment: Anvax runs inside your cloud', description: "Run Anvax in our cloud, your AWS or Azure account, or on-premises. Every source's permissions respected, sensitive data redacted, every query logged." },
  alternates: { canonical: 'https://www.anvax.in/security', languages: { 'x-default': 'https://www.anvax.in/security', en: 'https://www.anvax.in/security' } },
}

export default function SecurityPage() {
  return <SecurityClient />
}
