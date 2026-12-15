import type { Metadata } from 'next'
import { WowSublet } from '@/components/wow-sublet'

export const metadata: Metadata = {
  title: 'Untervermietung',
  description: 'Deine Wohnung professionell untervermieten. WOW Living betreut permanente Wohnungen während längerer Abwesenheit.',
}

export default function UntermietePage() {
  return <WowSublet />
}
