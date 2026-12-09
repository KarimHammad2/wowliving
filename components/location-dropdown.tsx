'use client'

import Link from 'next/link'
import { cityPath } from '@/lib/site'

const menuCities = ['Zürich', 'Zug', 'Basel', 'Schwyz', 'Luzern', 'Solothurn'] as const

export function LocationDropdown({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  if (!open) return null
  return (
    <div className="location-menu" id="location-menu" role="menu">
      {menuCities.map((city) => (
        <Link role="menuitem" key={city} href={cityPath(city)} onClick={onNavigate}>
          {city}
        </Link>
      ))}
    </div>
  )
}

export function ServicedApartmentsTrigger({
  open,
  active,
  onClick,
}: {
  open: boolean
  active?: boolean
  onClick: () => void
}) {
  return (
    <button className={`nav-link ${active ? 'is-active' : ''}`} type="button" aria-expanded={open} aria-controls="location-menu" onClick={onClick}>
      Serviced Apartments
    </button>
  )
}
