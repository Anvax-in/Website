import type { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Book a 20-minute walkthrough of Anvax',
  description: "See how Anvax gives your AI tools the context they're missing, using your own questions.",
  openGraph: {
    title: 'Book a 20-minute walkthrough of Anvax',
    description: "See how Anvax gives your AI tools the context they're missing, using your own questions.",
    url: 'https://www.anvax.in/contact',
  },
  twitter: { card: 'summary_large_image', title: 'Book a 20-minute walkthrough of Anvax', description: "See how Anvax gives your AI tools the context they're missing, using your own questions." },
  alternates: { canonical: 'https://www.anvax.in/contact', languages: { 'x-default': 'https://www.anvax.in/contact', en: 'https://www.anvax.in/contact' } },
}

export default function ContactPage() {
  return <ContactClient />
}
