import type { Metadata } from 'next'
import { WowNews } from '@/components/wow-news'

export const metadata: Metadata = {
  title: 'News',
  description: 'News und Updates von WOW Living.',
}

export default function NewsPage() {
  return <WowNews />
}
