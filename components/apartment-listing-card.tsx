'use client'

import Link from 'next/link'
import { apartmentPath, type Apartment } from '@/lib/site'
import { ApartmentImageCarousel } from './apartment-image-carousel'
import { useLocale } from './locale-provider'

function formatRooms(rooms: number) {
  return Number.isInteger(rooms) ? String(rooms) : rooms.toFixed(1)
}

export function ApartmentListingCard({
  apartment,
  onHover,
}: {
  apartment: Apartment
  onHover?: (id: string | null) => void
}) {
  const { language } = useLocale()
  const roomsLabel = language === 'EN' ? 'Rooms' : 'Zimmer'
  return (
    <article
      id={`listing-${apartment.id}`}
      className="listing-card"
      onMouseEnter={() => onHover?.(apartment.id)}
      onMouseLeave={() => onHover?.(null)}
    >
      <Link className="listing-card-link" href={apartmentPath(apartment)}>
        <span className="sr-only">{apartment.address}</span>
      </Link>
      <div className="listing-image">
        <ApartmentImageCarousel images={apartment.images} alt={`${apartment.address}`} sizes="(max-width: 800px) 92vw, 30vw" />
        {apartment.isNew && <img className="listing-badge" src="/images/listings/new-badge.png" alt="New" />}
      </div>
      <div className="listing-meta">
        <p className="listing-specs">
          {apartment.price} | {formatRooms(apartment.rooms)} {roomsLabel} | {apartment.area} m<sup>2</sup>
        </p>
        <p className="listing-address">{apartment.address}</p>
      </div>
    </article>
  )
}
