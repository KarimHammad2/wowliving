'use client'

import Image from 'next/image'
import Link from 'next/link'
import { partnerCopy } from '@/lib/partner'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

function ExchangeArrow() {
  return (
    <svg className="partner-exchange-arrow" viewBox="0 0 61 61" aria-hidden="true">
      <path d="M51.424 27.926h-21.23a.844.844 0 0 0-.844.843v3.938a.844.844 0 0 0 .844.844h21.23v3.239a1.688 1.688 0 0 0 2.881 1.193l6.051-6.051a1.687 1.687 0 0 0 0-2.386l-6.051-6.05a1.688 1.688 0 0 0-2.881 1.193Z" />
      <path d="M9.576 33.551h21.23a.844.844 0 0 0 .844-.844v-3.938a.844.844 0 0 0-.844-.844H9.576v-3.238a1.688 1.688 0 0 0-2.881-1.191L.644 29.545a1.687 1.687 0 0 0 0 2.386l6.051 6.051a1.688 1.688 0 0 0 2.881-1.193Z" />
    </svg>
  )
}

export function WowPartner() {
  const { language } = useLocale()
  const copy = partnerCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'

  return (
    <>
      <main className="partner-main">
        <div className="partner-hero-wrap">
          <div className="partner-hero photo-frame">
            <Image
              src="/images/partner-hero.jpg"
              alt={copy.heroAlt}
              fill
              priority
              sizes="(max-width: 700px) 92vw, 1580px"
            />
          </div>
          <div className="partner-bubble">
            <h2>{copy.bubbleTitle}</h2>
            <p>{copy.bubbleText}</p>
          </div>
        </div>

        <h1>
          {copy.title} <span>UP</span>
        </h1>

        <ul className="partner-exchanges">
          {copy.pairs.map(([you, us]) => (
            <li key={you}>
              <span>{you}</span>
              <ExchangeArrow />
              <span>{us}</span>
            </li>
          ))}
        </ul>

        <Link className="partner-cta" href="/business-apartment-contact">{copy.cta}</Link>

        <div className="partner-cards">
          {copy.cards.map((card) => (
            <article key={card.title}>
              <h2>{card.title}</h2>
              <p>{card.body}</p>
            </article>
          ))}
          <article className="partner-card-wide">
            <h2>{copy.wide.title}</h2>
            <p>{copy.wide.body}</p>
          </article>
        </div>

        <Link className="partner-cta" href="/business-apartment-contact">{copy.cta}</Link>
        <WowFooter copy={locale} />
      </main>
    </>
  )
}
