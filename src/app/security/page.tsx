import type { Metadata } from 'next'
import SecurityClient from './SecurityClient'

export const metadata: Metadata = {
  title: 'Security and governance: governance is the foundation',
  description: "Run Anvax in our managed cloud, your own cloud or on-prem. Eight layers of Anvax Guard on every query, and a hash-chained audit trail of everything the AI does. SOC 2 Type II, ISO 27001, ISO 42001 and HIPAA certified.",
  openGraph: { title: 'Security and governance: governance is the foundation', description: "Run Anvax in our managed cloud, your own cloud or on-prem. Eight layers of Anvax Guard on every query, and a hash-chained audit trail of everything the AI does. SOC 2 Type II, ISO 27001, ISO 42001 and HIPAA certified.", url: 'https://www.anvax.in/security' },
  twitter: { card: 'summary_large_image', title: 'Security and governance: governance is the foundation', description: "Run Anvax in our managed cloud, your own cloud or on-prem. Eight layers of Anvax Guard on every query, and a hash-chained audit trail of everything the AI does. SOC 2 Type II, ISO 27001, ISO 42001 and HIPAA certified." },
  alternates: { canonical: 'https://www.anvax.in/security', languages: { 'x-default': 'https://www.anvax.in/security', en: 'https://www.anvax.in/security' } },
}

export default function SecurityPage() {
  return <SecurityClient />
}
