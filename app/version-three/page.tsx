import type { Metadata } from 'next'
import { VersionThree } from '@/components/versions/version-three'

export const metadata: Metadata = {
  title: 'Version 03',
  description: 'Serviced apartments by WOW Living. Furnished and flexible, in six Swiss cities.',
}

export default function VersionThreePage() {
  return <VersionThree />
}
