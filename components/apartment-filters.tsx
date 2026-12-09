'use client'

import { phoneDisplay, phoneHref } from '@/lib/site'

export function ApartmentFilters({
  budget,
  rooms,
  people,
  onBudget,
  onRooms,
  onPeople,
}: {
  budget: string
  rooms: string
  people: string
  onBudget: (value: string) => void
  onRooms: (value: string) => void
  onPeople: (value: string) => void
}) {
  return (
    <div className="filter-toolbar">
      <div className="filter-controls">
        <label>
          <span className="sr-only">Budget</span>
          <select aria-label="Budget" value={budget} onChange={(event) => onBudget(event.target.value)}>
            <option value="all">Budget</option>
            <option value="under">Unter CHF 3.000</option>
            <option value="over">Ab CHF 3.000</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Zimmer</span>
          <select aria-label="Zimmer" value={rooms} onChange={(event) => onRooms(event.target.value)}>
            <option value="all">Zimmer</option>
            <option value="1.5">1.5 Zimmer</option>
            <option value="2.5">2.5 Zimmer</option>
            <option value="3.5">3.5 Zimmer</option>
          </select>
        </label>
        <label>
          <span className="sr-only">Personen</span>
          <select aria-label="Personen" value={people} onChange={(event) => onPeople(event.target.value)}>
            <option value="all">Personen</option>
            <option value="1">1 Person</option>
            <option value="2">2+ Personen</option>
          </select>
        </label>
      </div>
      <a className="filter-phone" href={phoneHref}>{phoneDisplay}</a>
    </div>
  )
}
