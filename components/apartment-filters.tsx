'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Chevron } from './icons'
import { useLocale } from './locale-provider'
import { phoneDisplay, phoneHref } from '@/lib/site'

export type ListingFilter = {
  budget: string
  rooms: string
  adults: number
  children: number
  pets: number
}

const priceClasses = [
  '1500 - 2000',
  '2000 - 2500',
  '2500 - 3000',
  '3000 - 3500',
  '3500 - 4000',
  '4000 - 4500',
  '4500 - 5000',
  '5000 - 5500',
  '5500 - 6000',
  '6000 - 6500',
  '6500 - 7000',
  '7000 - 7500',
  '7500 - 8000',
  '8000 - 8500',
  '8500 - 9000',
  '9000 - 9500',
  '9500 - 10000',
]

const roomOptions = ['1.5', '2.5', '3', '3.5', '4', '4.5', '5.5']

const copy = {
  EN: {
    budget: 'Budget',
    rooms: 'Rooms',
    people: 'People',
    priceClass: 'Price class',
    any: 'Any',
    adults: 'Adults',
    children: 'Children',
    pets: 'Pets',
    reset: 'Reset',
    apply: 'Apply',
  },
  DE: {
    budget: 'Budget',
    rooms: 'Zimmer',
    people: 'Personen',
    priceClass: 'Preisklasse',
    any: 'Beliebig',
    adults: 'Erwachsene',
    children: 'Kinder',
    pets: 'Haustiere',
    reset: 'Zurücksetzen',
    apply: 'Übernehmen',
  },
} as const

type Panel = 'budget' | 'rooms' | 'people'

export function ApartmentFilters({
  value,
  onChange,
}: {
  value: ListingFilter
  onChange: (value: ListingFilter) => void
}) {
  const { language } = useLocale()
  const labels = copy[language]
  const rootRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState<Panel | null>(null)
  const [budget, setBudget] = useState(value.budget)
  const [rooms, setRooms] = useState(value.rooms)
  const [adults, setAdults] = useState(value.adults)
  const [children, setChildren] = useState(value.children)
  const [pets, setPets] = useState(value.pets)
  const budgetId = useId()
  const roomsId = useId()

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const publish = () => {
      document.documentElement.style.setProperty('--filter-bar', `${el.offsetHeight}px`)
    }
    publish()
    const observer = new ResizeObserver(publish)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(null)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(null)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  function toggle(panel: Panel) {
    setBudget(value.budget)
    setRooms(value.rooms)
    setAdults(value.adults)
    setChildren(value.children)
    setPets(value.pets)
    setOpen((current) => (current === panel ? null : panel))
  }

  function commit(next: Partial<ListingFilter>) {
    onChange({ ...value, ...next })
    setOpen(null)
  }

  const budgetSelected = value.budget !== 'all' && value.budget !== ''
  const roomsSelected = value.rooms !== 'all' && value.rooms !== ''
  const peopleSelected = value.adults + value.children + value.pets > 0
  const budgetLabel = budgetSelected ? `CHF ${value.budget}` : labels.budget
  const roomsLabel = roomsSelected
    ? `${value.rooms} ${language === 'EN' ? 'Rooms' : 'Zimmer'}`
    : labels.rooms
  const peopleCount = value.adults + value.children
  const peopleLabel = peopleSelected
    ? `${peopleCount || value.pets} ${labels.people}`
    : labels.people

  return (
    <div className="filter-toolbar" ref={rootRef} translate="no">
      <div className="filter-controls">
        <div className={`filter-menu${open === 'budget' ? ' is-open' : ''}`}>
          <button className={`filter-pill${budgetSelected ? ' is-selected' : ''}`} type="button" aria-expanded={open === 'budget'} onClick={() => toggle('budget')}>
            {budgetLabel}
            <Chevron size={20} strokeWidth={2} />
          </button>
          {open === 'budget' && (
            <div className="filter-panel" role="dialog" aria-label={labels.budget}>
              <div className="filter-field">
                <label className="filter-price-label" htmlFor={budgetId}>{labels.priceClass}</label>
                <span className="filter-select-wrap">
                  <select id={budgetId} value={budget} onChange={(event) => setBudget(event.target.value)}>
                    <option value="all">{labels.any}</option>
                    {priceClasses.map((price) => (
                      <option key={price} value={price}>{price}</option>
                    ))}
                  </select>
                  <Chevron size={11} />
                </span>
              </div>
              <div className="filter-actions">
                <button className="filter-reset" type="button" onClick={() => setBudget('all')}>{labels.reset}</button>
                <button className="filter-apply" type="button" onClick={() => commit({ budget })}>{labels.apply}</button>
              </div>
            </div>
          )}
        </div>

        <div className={`filter-menu${open === 'rooms' ? ' is-open' : ''}`}>
          <button className={`filter-pill${roomsSelected ? ' is-selected' : ''}`} type="button" aria-expanded={open === 'rooms'} onClick={() => toggle('rooms')}>
            {roomsLabel}
            <Chevron size={20} strokeWidth={2} />
          </button>
          {open === 'rooms' && (
            <div className="filter-panel" role="dialog" aria-label={labels.rooms}>
              <div className="filter-field">
                <label htmlFor={roomsId}>{labels.rooms}</label>
                <span className="filter-select-wrap">
                  <select id={roomsId} value={rooms} onChange={(event) => setRooms(event.target.value)}>
                    <option value="all">{labels.any}</option>
                    {roomOptions.map((room) => (
                      <option key={room} value={room}>{room}</option>
                    ))}
                  </select>
                  <Chevron size={11} />
                </span>
              </div>
              <div className="filter-actions">
                <button className="filter-reset" type="button" onClick={() => setRooms('all')}>{labels.reset}</button>
                <button className="filter-apply" type="button" onClick={() => commit({ rooms })}>{labels.apply}</button>
              </div>
            </div>
          )}
        </div>

        <div className={`filter-menu${open === 'people' ? ' is-open' : ''}`}>
          <button className={`filter-pill${peopleSelected ? ' is-selected' : ''}`} type="button" aria-expanded={open === 'people'} onClick={() => toggle('people')}>
            {peopleLabel}
            <Chevron size={20} strokeWidth={2} />
          </button>
          {open === 'people' && (
            <div className="filter-panel filter-panel--people" role="dialog" aria-label={labels.people}>
              <div className="filter-people">
                <Stepper label={labels.adults} value={adults} onChange={setAdults} />
                <Stepper label={labels.children} value={children} onChange={setChildren} />
                <Stepper label={labels.pets} value={pets} onChange={setPets} />
              </div>
              <div className="filter-actions">
                <button
                  className="filter-reset"
                  type="button"
                  onClick={() => { setAdults(0); setChildren(0); setPets(0) }}
                >
                  {labels.reset}
                </button>
                <button className="filter-apply" type="button" onClick={() => commit({ adults, children, pets })}>{labels.apply}</button>
              </div>
            </div>
          )}
        </div>
      </div>
      <a className="filter-phone" href={phoneHref}>{phoneDisplay}</a>
    </div>
  )
}

function Stepper({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (value: number) => void
}) {
  return (
    <div className="filter-counter">
      <span>{label}</span>
      <div className="filter-stepper">
        <button className="filter-step" type="button" aria-label={`− ${label}`} onClick={() => onChange(Math.max(0, value - 1))}>−</button>
        <span className="filter-count" aria-live="polite">{value === 0 ? '–' : value}</span>
        <button className="filter-step" type="button" aria-label={`+ ${label}`} onClick={() => onChange(Math.min(9, value + 1))}>+</button>
      </div>
    </div>
  )
}
