'use client'

import Link from 'next/link'
import { cityDisplayName, cityPath } from '@/lib/site'

const menuCities = ['Zürich', 'Zug', 'Basel', 'Schwyz', 'Luzern', 'Solothurn'] as const

export function LocationDropdown({ open, onNavigate, copy = 'de' }: { open: boolean; onNavigate: () => void; copy?: 'de' | 'en' }) {
  if (!open) return null
  return (
    <div className="location-menu" id="location-menu" role="menu" translate="no">
      {menuCities.map((city) => (
        <Link role="menuitem" key={city} href={cityPath(city)} onClick={onNavigate}>
          {cityDisplayName(city, copy === 'en' ? 'EN' : 'DE')}
        </Link>
      ))}
    </div>
  )
}

export function ServicedApartmentsTrigger({ active }: { active?: boolean }) {
  return (
    <Link className={`nav-link ${active ? 'is-active' : ''}`} href="/serviced-apartments">
      Serviced Apartments
    </Link>
  )
}
