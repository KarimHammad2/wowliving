import type { Metadata } from 'next'
import { WowAbout } from '@/components/wow-about'

export const metadata: Metadata = {
  title: 'Über uns',
  description: 'Das Team hinter WOW Living und warum Serviced Apartments bei uns persönlich bleiben.',
}

export default function AboutPage() {
  return <WowAbout />
}
