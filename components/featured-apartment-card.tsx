import Link from 'next/link'
import { ApartmentImageCarousel } from './apartment-image-carousel'

export function FeaturedApartmentCard({
  city,
  rooms,
  image,
  href,
}: {
  city: string
  rooms: string
  image: string
  href: string
}) {
  return (
    <article className="featured-card photo-frame">
      <ApartmentImageCarousel images={[image]} alt={`${city}, ${rooms}`} sizes="(max-width: 700px) 92vw, 46vw" />
      <Link className="featured-hit" href={href}>
        <span className="featured-copy">
          <strong>{city}</strong>
          <span>{rooms}</span>
        </span>
      </Link>
    </article>
  )
}
