'use client'

import { cityDisplayName, featuredApartments } from '@/lib/site'
import { FeaturedApartmentCard } from './featured-apartment-card'
import { useLocale } from './locale-provider'

export function FeaturedApartmentGrid() {
  const { language } = useLocale()
  const english = language === 'EN'

  return (
    <section className="featured-grid" aria-label={english ? 'Featured serviced apartments' : 'Ausgewählte Serviced Apartments'}>
      {featuredApartments.map((apartment) => (
        <FeaturedApartmentCard
          key={`${apartment.city}-${apartment.rooms}`}
          city={cityDisplayName(apartment.city, language)}
          rooms={english ? apartment.rooms.replace('Zimmer', 'Rooms') : apartment.rooms}
          image={apartment.image}
          href={apartment.href}
        />
      ))}
    </section>
  )
}
