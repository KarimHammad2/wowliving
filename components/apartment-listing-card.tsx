import type { Apartment } from '@/lib/site'
import { ApartmentImageCarousel } from './apartment-image-carousel'

export function ApartmentListingCard({ apartment }: { apartment: Apartment }) {
  return (
    <article className="listing-card">
      <div className="listing-image">
        <ApartmentImageCarousel images={apartment.images} alt={`${apartment.title} in ${apartment.city}`} sizes="(max-width: 700px) 92vw, 30vw" />
      </div>
      <div className="listing-meta">
        {apartment.price} | {apartment.rooms.toFixed(1)} ZIMMER | {apartment.area} M²
        <span className="listing-address">{apartment.address}</span>
      </div>
    </article>
  )
}
