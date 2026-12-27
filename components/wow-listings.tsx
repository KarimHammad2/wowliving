'use client'

import { Fragment, useMemo, useState } from 'react'
import { Arrow } from './icons'
import { ApartmentFilters, type ListingFilter } from './apartment-filters'
import { ApartmentListingCard } from './apartment-listing-card'
import { ApartmentMap } from './apartment-map'
import { cityDisplayName, type Apartment } from '@/lib/site'
import { WowFooter } from './wow-footer'
import { useLocale } from './locale-provider'

export type ListingSection = {
  label: string
  apartments: Apartment[]
}

function guestCapacity(rooms: number) {
  if (rooms <= 1.5) return 2
  if (rooms <= 2.5) return 2
  if (rooms <= 3) return 3
  if (rooms <= 3.5) return 4
  if (rooms <= 4.5) return 5
  return 6
}

export function WowListings({
  apartments = [],
  title = 'Serviced Apartments',
  sections,
  city,
}: {
  apartments?: Apartment[]
  title?: string
  sections?: ListingSection[]
  city?: string
}) {
  const { language } = useLocale()
  const [filters, setFilters] = useState<ListingFilter>({
    budget: 'all',
    rooms: 'all',
    adults: 0,
    children: 0,
    pets: 0,
  })
  const [page, setPage] = useState(1)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const source = useMemo(() => {
    const groups = sections?.length ? sections : [{ label: city ?? 'Basel', apartments }]
    return groups.flatMap((group) => group.apartments.map((apartment) => ({ label: group.label, apartment })))
  }, [apartments, sections, city])
  const filtered = useMemo(() => source.filter(({ apartment }) => {
    const budgetMatch = filters.budget === 'all' || apartment.price.includes(filters.budget)
    const roomMatch = filters.rooms === '' || filters.rooms === 'all' || apartment.rooms === Number(filters.rooms)
    const guests = filters.adults + filters.children
    const peopleMatch = guests === 0 || guests <= guestCapacity(apartment.rooms)
    return budgetMatch && roomMatch && peopleMatch
  }), [source, filters])
  const pageSize = 14
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const visible = filtered.slice((safePage - 1) * pageSize, safePage * pageSize)
  const blocks: ListingSection[] = []
  for (const item of visible) {
    const last = blocks[blocks.length - 1]
    if (!last || last.label !== item.label) blocks.push({ label: item.label, apartments: [item.apartment] })
    else last.apartments.push(item.apartment)
  }
  const headingCity = city ?? blocks[0]?.label ?? sections?.[0]?.label ?? 'Basel'
  const headingLabel = cityDisplayName(headingCity, language)
  const mapMarkers = useMemo(
    () => visible.map(({ apartment }) => ({
      id: apartment.id,
      title: apartment.address,
      address: apartment.address,
      city: apartment.city,
    })),
    [visible],
  )

  return (
    <>
      <main className="wow-container inner-main listings-main">
        <div className="filter-anchor">
          <ApartmentFilters
            value={filters}
            onChange={(next) => { setFilters(next); setPage(1) }}
          />
        </div>
        <div className="listing-layout">
          <h1 className="page-title">{title} <span>{headingLabel}</span></h1>
          <section className="listing-grid" aria-label={`${title} ${headingLabel}`}>
            {blocks.map((block, index) => (
              <Fragment key={`${block.label}-${index}`}>
                {index > 0 && <h2 className="listing-section-title">{title} <span>{cityDisplayName(block.label, language)}</span></h2>}
                {block.apartments.map((apartment) => (
                  <ApartmentListingCard key={apartment.id} apartment={apartment} onHover={setHoveredId} />
                ))}
              </Fragment>
            ))}
          </section>
          {filtered.length === 0 && (
            <p className="empty-listings" role="status">
              {language === 'EN' ? 'No apartments match this selection.' : 'Keine Apartments entsprechen der Auswahl.'}
            </p>
          )}
          <ApartmentMap
            city={headingLabel}
            activeId={hoveredId}
            markers={mapMarkers}
            onMarkerClick={(id) => {
              document.getElementById(`listing-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }}
          />
          <nav className="pagination" aria-label="Seitennavigation">
            <button type="button" aria-label="Vorherige Seite" disabled={safePage <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>
              <Arrow direction="left" />
            </button>
            <button type="button" aria-label="Nächste Seite" disabled={safePage >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>
              <Arrow direction="right" />
            </button>
          </nav>
        </div>
        <WowFooter />
      </main>
    </>
  )
}
