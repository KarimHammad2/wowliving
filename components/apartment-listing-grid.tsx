import type { Apartment } from '@/lib/site'
import { ApartmentListingCard } from './apartment-listing-card'

export function ApartmentListingGrid({ apartments }: { apartments: Apartment[] }) {
  return (
    <section className="listing-grid" aria-label="Serviced Apartments">
      {apartments.map((apartment) => <ApartmentListingCard key={apartment.id} apartment={apartment} />)}
    </section>
  )
}
