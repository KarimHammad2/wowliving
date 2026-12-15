import type { Metadata } from 'next'
import { WowConcept } from '@/components/wow-concept'

export const metadata: Metadata = {
  title: 'Konzept',
  description: 'Das WOW Konzept: einfach, flexibel und persönlich – Serviced Apartments in der Schweiz.',
}

export default function ConceptPage() {
  return <WowConcept />
}
