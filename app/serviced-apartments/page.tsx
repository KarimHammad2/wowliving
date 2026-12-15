import type { Metadata } from 'next'
import { WowListings } from '@/components/wow-listings'
import { baselApartments } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Serviced Apartments Basel',
  description: 'Serviced Apartments in Basel und Zug entdecken und filtern.',
}

export default function ServicedApartmentsPage() {
  const basel = baselApartments.filter((apartment) => apartment.city === 'Basel')
  const zug = baselApartments.filter((apartment) => apartment.city !== 'Basel')

  return (
    <WowListings
      title="Serviced Apartments"
      sections={[
        { label: 'Basel', apartments: basel },
        { label: 'Zug', apartments: zug },
      ]}
    />
  )
}
