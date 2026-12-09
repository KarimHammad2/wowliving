import { featuredApartments } from '@/lib/site'
import { FeaturedApartmentCard } from './featured-apartment-card'

export function FeaturedApartmentGrid() {
  return (
    <section className="featured-grid" aria-label="Ausgewählte Serviced Apartments">
      {featuredApartments.map((apartment) => (
        <FeaturedApartmentCard key={`${apartment.city}-${apartment.rooms}`} {...apartment} />
      ))}
    </section>
  )
}
