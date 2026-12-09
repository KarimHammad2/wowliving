import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WowListings } from '@/components/wow-listings'
import { cms } from '@/lib/cms'
import { baselApartments } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Serviced Apartments Basel',
  description: 'Möblierte WOW Living Apartments in Basel entdecken und filtern.',
}

export default async function ApartmentsPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params
  if (city.toLowerCase() !== 'basel') notFound()
  const entries = await cms.getEntries('apartments')
  const apartments = entries
    .filter((entry) => entry.data.published && entry.data.city.toLowerCase() === 'basel')
    .map((entry) => ({
      id: entry.slug,
      title: entry.title,
      city: entry.data.city,
      price: entry.data.price,
      rooms: entry.data.rooms,
      area: entry.data.area,
      address: entry.data.address,
      images: [entry.data.image],
    }))
  return <WowListings apartments={apartments.length > 0 ? apartments : baselApartments} />
}
