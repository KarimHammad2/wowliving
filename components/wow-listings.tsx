'use client'

import { useMemo, useState } from 'react'
import { Arrow } from './icons'
import { ApartmentFilters } from './apartment-filters'
import { ApartmentListingGrid } from './apartment-listing-grid'
import { ApartmentMap } from './apartment-map'
import { FAQPreview } from './faq-preview'
import type { Apartment } from '@/lib/site'
import { WowFooter } from './wow-footer'
import { WowHeader } from './wow-header'

function priceValue(price: string) {
  const match = price.match(/\d+/)
  return match ? Number(match[0]) : 0
}

export function WowListings({ apartments }: { apartments: Apartment[] }) {
  const [budget, setBudget] = useState('all')
  const [rooms, setRooms] = useState('all')
  const [people, setPeople] = useState('all')
  const [page, setPage] = useState(1)
  const filtered = useMemo(() => apartments.filter((apartment) => {
    const amount = priceValue(apartment.price)
    const budgetMatch = budget === 'all' || (budget === 'under' ? amount < 3000 : amount >= 3000)
    const roomMatch = rooms === 'all' || apartment.rooms === Number(rooms)
    const peopleMatch = people === 'all' || (people === '1' ? apartment.rooms <= 1.5 : apartment.rooms >= 2)
    return budgetMatch && roomMatch && peopleMatch
  }), [apartments, budget, rooms, people])
  const pageSize = 4
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)

  return (
    <>
      <WowHeader filters={
        <ApartmentFilters
          budget={budget}
          rooms={rooms}
          people={people}
          onBudget={(value) => { setBudget(value); setPage(1) }}
          onRooms={(value) => { setRooms(value); setPage(1) }}
          onPeople={(value) => { setPeople(value); setPage(1) }}
        />
      } />
      <main className="wow-container inner-main">
        <h1 className="page-title">Serviced Apartments <span>Basel</span></h1>
        <div className="listing-layout">
          <ApartmentListingGrid apartments={visible} />
          {filtered.length === 0 && <p className="empty-listings" role="status">Keine Apartments entsprechen der Auswahl.</p>}
          <ApartmentMap />
          <nav className="pagination" aria-label="Seitennavigation">
            <button type="button" aria-label="Vorherige Seite" disabled={safePage <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>
              <Arrow direction="left" />
            </button>
            <button type="button" aria-label="Nächste Seite" disabled={safePage >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>
              <Arrow direction="right" />
            </button>
          </nav>
        </div>
        <FAQPreview />
        <WowFooter />
      </main>
    </>
  )
}
