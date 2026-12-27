import type { Metadata } from 'next'
import { WowAgbPage } from '@/components/wow-legal-page'

export const metadata: Metadata = {
  title: 'AGB',
}

export default function AgbAliasPage() {
  return <WowAgbPage />
}
