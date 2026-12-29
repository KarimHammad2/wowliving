'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { apartmentDetail, type TravelMode } from '@/lib/apartment-detail'
import { apartmentInquiryPath, type Apartment } from '@/lib/site'
import { ApartmentGallery, FloorPlanButton } from './apartment-gallery'
import { GoogleMapCanvas } from './google-map-canvas'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

function StarIcon() {
  return (
    <svg className="detail-badge" viewBox="0 0 35 35" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M17.483 0A17.5 17.5 0 1 0 35 17.5 17.491 17.491 0 0 0 17.483 0ZM24.9 28l-7.4-4.462L10.1 28l1.96-8.417-6.53-5.653 8.61-.735L17.5 5.25l3.36 7.927 8.61.735-6.527 5.653L24.9 28Z" />
    </svg>
  )
}

function CheckBadge() {
  return (
    <svg className="detail-badge" viewBox="0 0 35.875 34.875" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M34.875 17.437A17.438 17.438 0 1 1 17.437 0a17.437 17.437 0 0 1 17.438 17.437ZM15.42 26.67l12.938-12.933a1.125 1.125 0 0 0 0-1.591l-1.591-1.595a1.125 1.125 0 0 0-1.591 0L14.625 21.102l-4.926-4.926a1.125 1.125 0 0 0-1.591 0l-1.592 1.59a1.125 1.125 0 0 0 0 1.591l7.313 7.313a1.125 1.125 0 0 0 1.591 0Z" />
    </svg>
  )
}

function TravelIcon({ mode }: { mode: TravelMode }) {
  if (mode === 'driving') {
    return (
      <svg viewBox="0 0 33.75 27" aria-hidden="true">
        <path fill="currentColor" d="M30.843,14.929l-.79-1.976-1.4-3.5A7.837,7.837,0,0,0,21.34,4.5H12.41A7.837,7.837,0,0,0,5.1,9.45l-1.4,3.5-.79,1.976A4.49,4.49,0,0,0,0,19.125V22.5a4.463,4.463,0,0,0,1.125,2.948v3.8a2.25,2.25,0,0,0,2.25,2.25h2.25a2.25,2.25,0,0,0,2.25-2.25V27h18v2.25a2.25,2.25,0,0,0,2.25,2.25h2.25a2.25,2.25,0,0,0,2.25-2.25v-3.8A4.461,4.461,0,0,0,33.75,22.5V19.125A4.49,4.49,0,0,0,30.843,14.929ZM9.276,11.121A3.375,3.375,0,0,1,12.41,9h8.93a3.375,3.375,0,0,1,3.134,2.121l1.4,3.5h-18l1.4-3.5ZM5.625,22.486a2.122,2.122,0,0,1-2.25-2.243A2.122,2.122,0,0,1,5.625,18C6.975,18,9,20.019,9,21.364S6.975,22.486,5.625,22.486Zm22.5,0c-1.35,0-3.375.224-3.375-1.121S26.775,18,28.125,18a2.122,2.122,0,0,1,2.25,2.243,2.122,2.122,0,0,1-2.25,2.243Z" transform="translate(0 -4.5)" />
      </svg>
    )
  }
  if (mode === 'walking') {
    return (
      <svg viewBox="0 0 22.504 36.005" aria-hidden="true">
        <path fill="currentColor" d="M14.625,6.75A3.375,3.375,0,1,0,11.25,3.375,3.376,3.376,0,0,0,14.625,6.75ZM21.27,17.234l-1.638-.83-.682-2.067A7.666,7.666,0,0,0,11.763,9c-2.531-.007-3.93.71-6.56,1.772A6.707,6.707,0,0,0,1.709,14.02l-.471.956a2.257,2.257,0,0,0,1,3.016,2.22,2.22,0,0,0,2.988-1.005l.471-.956a2.235,2.235,0,0,1,1.16-1.083l1.884-.759L7.671,18.457a4.516,4.516,0,0,0,1.048,4.134l4.212,4.6a4.538,4.538,0,0,1,1.048,1.948l1.287,5.154a2.25,2.25,0,1,0,4.366-1.09L18.07,26.944A4.5,4.5,0,0,0,17.023,25l-3.2-3.495,1.209-4.83.387,1.16a4.484,4.484,0,0,0,2.229,2.6l1.638.83a2.22,2.22,0,0,0,2.988-1.005,2.276,2.276,0,0,0-1.005-3.023ZM5.175,27.127a4.363,4.363,0,0,1-1,1.512L.661,32.161a2.25,2.25,0,0,0,3.178,3.185L8.016,31.17a4.57,4.57,0,0,0,1-1.512l.949-2.377c-3.888-4.24-2.721-2.939-3.333-3.776L5.175,27.127Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 21 30" aria-hidden="true">
      <path fill="currentColor" d="M28.5,25.41V12.75c0-4.185-3.915-5.1-9.015-5.235l1.14-2.265H25.5V3h-15V5.25h7.125l-1.14,2.28C11.79,7.665,7.5,8.6,7.5,12.75V25.41a4.81,4.81,0,0,0,3.885,4.455L9,32.25V33h3.345l3-3H21l3,3h3v-.75L24.75,30h-.12C27.165,30,28.5,27.945,28.5,25.41ZM18,27.75a2.25,2.25,0,1,1,2.25-2.25A2.247,2.247,0,0,1,18,27.75ZM25.5,21h-15V13.5h15Z" transform="translate(-7.5 -3)" />
    </svg>
  )
}

function CollapsibleSection({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [clipped, setClipped] = useState(true)

  useEffect(() => {
    const card = ref.current
    if (!card) return
    const measure = () => {
      const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
      const limit = (window.matchMedia('(max-width: 1000px)').matches ? 18.75 : 25.625) * rem
      setClipped(card.scrollHeight > limit + 2)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(card)
    return () => observer.disconnect()
  }, [paragraphs])

  const interactive = open || clipped

  return (
    <article
      ref={ref}
      className={`detail-card detail-prose${open ? ' is-open' : ''}${clipped ? ' is-clipped' : ''}`}
      onClick={() => {
        if (interactive) setOpen((current) => !current)
      }}
      onKeyDown={(event) => {
        if (!interactive) return
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          setOpen((current) => !current)
        }
      }}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-expanded={interactive ? open : undefined}
    >
      <h2>{title}</h2>
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </article>
  )
}

function FactList({ items, starred = false }: { items: string[]; starred?: boolean }) {
  return (
    <ul className="detail-list">
      {items.map((item) => (
        <li key={item}>
          {starred ? <StarIcon /> : <CheckBadge />}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function ApartmentDetail({ apartment }: { apartment: Apartment }) {
  const { language } = useLocale()
  const english = language === 'EN'
  const detail = apartmentDetail(apartment, english ? 'en' : 'de')

  return (
    <>
      <main className="wow-container home-main detail-main">
        <h1 className="detail-title">Serviced Apartments <span>{detail.city}</span></h1>

        <section className="detail-hero">
          <article className="detail-card detail-summary">
            <div className="detail-summary-body">
              <h2>{detail.headline}</h2>
              <p className="detail-address">
                {detail.street}
                {detail.place ? <><br />{detail.place}</> : null}
              </p>
              <p className="detail-specs">
                <span>{detail.beds}</span>
                <span>{detail.area}</span>
              </p>
              <p className="detail-price">
                <span>{detail.priceLabel}</span>
                {detail.price}
              </p>
            </div>
            <Link className="detail-enquire" href={apartmentInquiryPath(apartment)}>{detail.enquire}</Link>
          </article>
          <ApartmentGallery images={apartment.images} alt={detail.photoAlt} />
        </section>

        <section className="detail-pair">
          <div className="detail-map">
            <GoogleMapCanvas
              className="apartment-map-canvas"
              markers={[{ id: apartment.id, title: apartment.address, address: apartment.address, city: apartment.city }]}
              city={apartment.city}
              zoom={14}
              label={detail.mapLabel}
            />
          </div>
          <FloorPlanButton src="/images/floor-plan.webp" alt={detail.floorPlanLabel} />
        </section>

        <section className="detail-facts">
          <article className="detail-card detail-highlights">
            <h2>{detail.highlightsTitle}</h2>
            <FactList items={detail.highlights} starred />
          </article>
          <article className="detail-card">
            <h2>{detail.locationsTitle}</h2>
            <ul className="detail-list detail-list--locations">
              {detail.locations.map((item) => (
                <li key={item.label}>
                  <span className="detail-loc-icon"><TravelIcon mode={item.mode} /></span>
                  <span>{item.label} – {item.minutes} min</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        {detail.sections.map((section) => (
          <CollapsibleSection key={section.title} title={section.title} paragraphs={section.paragraphs} />
        ))}

        <section className="detail-split">
          <article className="detail-card">
            <h2>{detail.servicesTitle}</h2>
            <FactList items={detail.services} />
          </article>
          <article className="detail-card">
            <h2>{detail.equipmentTitle}</h2>
            <FactList items={detail.equipment} />
          </article>
        </section>

        <WowFooter copy={english ? 'en' : 'de'} />
      </main>
    </>
  )
}
