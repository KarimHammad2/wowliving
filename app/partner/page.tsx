import type { Metadata } from 'next'
import { WowPartner } from '@/components/wow-partner'

export const metadata: Metadata = {
  title: 'Partner up',
  description: 'Grundstück, Projekt oder Idee: WOW Living sucht Partner, die Serviced Apartments gemeinsam entwickeln und betreiben.',
}

export default function PartnerPage() {
  return <WowPartner />
}
