import Link from 'next/link'
import { Fragment } from 'react'
import { cities, cityPath } from '@/lib/site'

export function CityNavigation({ activeCity }: { activeCity: string }) {
  return (
    <nav className="city-nav" aria-label="Städte">
      {cities.map((city, index) => (
        <Fragment key={city}>
          {index > 0 && <span className="city-nav-sep" aria-hidden="true">|</span>}
          <Link className={activeCity === city ? 'active' : ''} href={cityPath(city)}>
            {city}
          </Link>
        </Fragment>
      ))}
    </nav>
  )
}