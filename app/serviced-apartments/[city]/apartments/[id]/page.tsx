import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ApartmentDetail } from '@/components/apartment-detail'
import { baselApartments, citySlug, findApartment } from '@/lib/site'

export function generateStaticParams() {
  return baselApartments.map((apartment) => ({
    city: citySlug(apartment.city),
    id: apartment.id,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ city: string; id: string }> }): Promise<Metadata> {
  const { city, id } = await params
  const apartment = findApartment(city, id)
  if (!apartment) return {}
  return {
    title: apartment.title,
    description: `${apartment.price} | ${apartment.rooms} Zimmer | ${apartment.area} m² in ${apartment.city}.`,
  }
}

export default async function ApartmentPage({ params }: { params: Promise<{ city: string; id: string }> }) {
  const { city, id } = await params
  const apartment = findApartment(city, id)
  if (!apartment) notFound()
  return <ApartmentDetail apartment={apartment} />
}
