import type { Metadata } from 'next'
import IndustriesClient from './IndustriesClient'

export const metadata: Metadata = {
  title: 'Industries | Anvax',
  description: 'Anvax for financial services, insurance, healthcare, legal, public sector, energy and education: the questions, workflows and controls each sector needs, on one governed context layer.',
  openGraph: {
    title: 'Industries | Anvax',
    description: 'Anvax for financial services, insurance, healthcare, legal, public sector, energy and education: the questions, workflows and controls each sector needs, on one governed context layer.',
    url: 'https://www.anvax.in/industries',
  },
  twitter: { card: 'summary_large_image', title: 'Industries | Anvax', description: 'Anvax for financial services, insurance, healthcare, legal, public sector, energy and education: the questions, workflows and controls each sector needs, on one governed context layer.' },
  alternates: { canonical: 'https://www.anvax.in/industries', languages: { 'x-default': 'https://www.anvax.in/industries', en: 'https://www.anvax.in/industries' } },
}

export default function IndustriesPage() {
  return <IndustriesClient />
}
