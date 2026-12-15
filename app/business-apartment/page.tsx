import type { Metadata } from 'next'
import { WowListings } from '@/components/wow-listings'
import { baselApartments } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Business Apartments Basel',
  description: 'Business Apartments in Basel und Zug entdecken und filtern.',
}

export default function BusinessApartmentsPage() {
  const basel = baselApartments.filter((apartment) => apartment.city === 'Basel')
  const zug = baselApartments.filter((apartment) => apartment.city !== 'Basel')

  return (
    <WowListings
      title="Business Apartments"
      sections={[
        { label: 'Basel', apartments: basel },
        { label: 'Zug', apartments: zug },
      ]}
    />
  )
}
