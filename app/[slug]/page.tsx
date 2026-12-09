import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WowInfoPage } from '@/components/wow-info-page'

const infoPages = {
  about: 'Über uns',
  concept: 'Konzept',
  partner: 'Partner up',
  philosophy: 'Philosophie',
  contact: 'Kontakt',
  'business-apartment': 'Business Apartment',
  untermiete: 'Untermiete',
  podcast: 'Living in a Podcast',
  news: 'News',
  'what-is-serviced-apartment': 'Was ist ein Serviced Apartment?',
  impressum: 'Impressum',
  agb: 'AGB',
} as const

export function generateStaticParams() {
  return Object.keys(infoPages).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const title = infoPages[slug as keyof typeof infoPages]
  return title ? { title } : {}
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const title = infoPages[slug as keyof typeof infoPages]
  if (!title) notFound()
  return <WowInfoPage title={title} isContact={slug === 'contact'} />
}
