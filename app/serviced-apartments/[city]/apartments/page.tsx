import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WowListings } from '@/components/wow-listings'
import { apartmentsForCity, cities, cityNameFromSlug, citySlug } from '@/lib/site'

export function generateStaticParams() {
  return cities.map((city) => ({ city: citySlug(city) }))
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params
  const name = cityNameFromSlug(city)
  if (!name) return { title: 'Serviced Apartments' }
  return {
    title: `Serviced Apartments ${name}`,
    description: `Möblierte WOW Living Apartments in ${name} entdecken und filtern.`,
  }
}

export default async function ApartmentsPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params
  const name = cityNameFromSlug(city)
  if (!name) notFound()
  return <WowListings title="Serviced Apartments" city={name} apartments={apartmentsForCity(name)} />
}
