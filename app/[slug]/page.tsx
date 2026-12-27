import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { InquiryPage } from '@/components/inquiry-page'
import { WowAgbPage, WowImpressumPage } from '@/components/wow-legal-page'
import { WowWhatIs } from '@/components/wow-what-is'

const infoPages = {
  contact: 'Inquire here',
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
  if (slug === 'contact') return <InquiryPage />
  if (slug === 'what-is-serviced-apartment') return <WowWhatIs />
  if (slug === 'impressum') return <WowImpressumPage />
  if (slug === 'agb') return <WowAgbPage />
  notFound()
}
