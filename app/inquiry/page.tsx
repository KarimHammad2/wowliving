import type { Metadata } from 'next'
import { InquiryPage } from '@/components/inquiry-page'
import { inquiryLocationForCity, inquiryPropertyForApartment } from '@/lib/inquiry'
import { findApartmentById } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Anfrage Apartment',
  description: 'Jetzt anfragen und eine Offerte für ein WOW Living Serviced Apartment erhalten.',
}

export default async function InquiryRoute({
  searchParams,
}: {
  searchParams: Promise<{ apartment?: string | string[] }>
}) {
  const params = await searchParams
  const apartmentId = Array.isArray(params.apartment) ? params.apartment[0] : params.apartment
  const apartment = apartmentId ? findApartmentById(apartmentId) : null

  return (
    <InquiryPage
      initialLocation={apartment ? inquiryLocationForCity(apartment.city) : ''}
      initialProperty={apartment ? inquiryPropertyForApartment(apartment) : ''}
    />
  )
}
