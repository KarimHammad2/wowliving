import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WowCity } from '@/components/wow-city'

const citySlugs = ['basel', 'zug', 'luzern', 'zurich', 'schwyz', 'solothurn']

export function generateStaticParams() {
  return citySlugs.map((city) => ({ city }))
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params
  const label = city === 'zurich' ? 'Zürich' : `${city.charAt(0).toUpperCase()}${city.slice(1)}`
  return { title: `Serviced Apartments ${label}`, description: `Entdecke WOW Living Serviced Apartments in ${label}.` }
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params
  if (!citySlugs.includes(city.toLowerCase())) notFound()
  return <WowCity slug={city} />
}
