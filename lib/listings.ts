import type { ListingFilter } from '@/components/apartment-filters'
import type { Apartment } from '@/lib/site'

export function guestCapacity(rooms: number) {
  if (rooms <= 1.5) return 2
  if (rooms <= 2.5) return 2
  if (rooms <= 3) return 3
  if (rooms <= 3.5) return 4
  if (rooms <= 4.5) return 5
  return 6
}

function parseRange(value: string) {
  const numbers = value.match(/\d+/g)?.map(Number) ?? []
  const min = numbers[0] ?? 0
  const max = numbers[1] ?? min
  return { min, max }
}

export function apartmentMatchesFilters(apartment: Apartment, filters: ListingFilter) {
  const budgetMatch = filters.budget === 'all' || apartment.price.includes(filters.budget)
  const roomMatch = filters.rooms === '' || filters.rooms === 'all' || apartment.rooms === Number(filters.rooms)
  const guests = filters.adults + filters.children
  const peopleMatch = guests === 0 || guests <= guestCapacity(apartment.rooms)
  return budgetMatch && roomMatch && peopleMatch
}

export function apartmentMatchScore(apartment: Apartment, filters: ListingFilter) {
  let score = 0

  if (filters.budget !== 'all') {
    const wanted = parseRange(filters.budget)
    const actual = parseRange(apartment.price)
    if (actual.max < wanted.min) score += wanted.min - actual.max
    else if (actual.min > wanted.max) score += actual.min - wanted.max
  }

  if (filters.rooms !== '' && filters.rooms !== 'all') {
    score += Math.abs(apartment.rooms - Number(filters.rooms)) * 800
  }

  const guests = filters.adults + filters.children
  if (guests > 0) {
    const capacity = guestCapacity(apartment.rooms)
    if (guests > capacity) score += (guests - capacity) * 1200
  }

  return score
}

export function closestApartments<T extends { apartment: Apartment }>(items: T[], filters: ListingFilter) {
  return [...items].sort((left, right) => {
    const scoreDiff = apartmentMatchScore(left.apartment, filters) - apartmentMatchScore(right.apartment, filters)
    if (scoreDiff !== 0) return scoreDiff
    return left.apartment.price.localeCompare(right.apartment.price)
  })
}
