'use client'

import { Fragment, useMemo, useState } from 'react'
import { Arrow } from './icons'
import { ApartmentFilters, type ListingFilter } from './apartment-filters'
import { ApartmentListingCard } from './apartment-listing-card'
import { ApartmentMap } from './apartment-map'
import { apartmentMatchesFilters, closestApartments } from '@/lib/listings'
import { cityDisplayName, type Apartment } from '@/lib/site'
import { WowFooter } from './wow-footer'
import { useLocale } from './locale-provider'

export type ListingSection = {
  label: string
  apartments: Apartment[]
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
  const exact = useMemo(
    () => source.filter(({ apartment }) => apartmentMatchesFilters(apartment, filters)),
    [source, filters],
  )
  const filtersActive = filters.budget !== 'all' || (filters.rooms !== 'all' && filters.rooms !== '') || filters.adults + filters.children + filters.pets > 0
  const noExactMatch = filtersActive && exact.length === 0
  const filtered = noExactMatch ? closestApartments(source, filters) : exact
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
  const emptyCopy = language === 'EN'
    ? { title: 'Your search returned no results', hint: 'Adjust your filters and try again.' }
    : { title: 'Ihre Suche lieferte keine Resultate', hint: 'Passen Sie Ihre Filter an und versuchen Sie es erneut.' }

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
            {noExactMatch && (
              <div className="empty-listings" role="status">
                <strong>{emptyCopy.title}</strong>
                <p>{emptyCopy.hint}</p>
              </div>
            )}
            {blocks.map((block, index) => (
              <Fragment key={`${block.label}-${index}`}>
                {index > 0 && <h2 className="listing-section-title">{title} <span>{cityDisplayName(block.label, language)}</span></h2>}
                {block.apartments.map((apartment) => (
                  <ApartmentListingCard key={apartment.id} apartment={apartment} onHover={setHoveredId} />
                ))}
              </Fragment>
            ))}
          </section>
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
