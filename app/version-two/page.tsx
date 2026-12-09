import type { Metadata } from 'next'
import { VersionTwo } from '@/components/versions/version-two'

export const metadata: Metadata = {
  title: 'Version 02',
  description: 'WOW Living serviced apartments in Switzerland. Furnished, flexible stays in six cities.',
}

export default function VersionTwoPage() {
  return <VersionTwo />
}
