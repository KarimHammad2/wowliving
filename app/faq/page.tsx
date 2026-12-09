import type { Metadata } from 'next'
import { WowFaq } from '@/components/wow-faq'

export const metadata: Metadata = {
  title: 'Q&A',
  description: 'Antworten auf häufige Fragen rund um WOW Living Serviced Apartments.',
}

export default function FaqPage() {
  return <WowFaq />
}
