'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale } from './locale-provider'

const cards = [
  { src: '/images/work-together-interior.webp', alt: 'WOW Living Apartment', href: '/untermiete', de: 'Untermiete', en: 'Subletting' },
  { src: '/images/work-together-team.webp', alt: 'WOW Living Team', href: '/concept', de: 'Konzept', en: 'Concept' },
  { src: '/images/work-together-chair.webp', alt: 'WOW Living Apartment armchair', href: '/partner', de: 'Partner up', en: 'Partner up' },
] as const

export function WorkTogetherSection() {
  const { language } = useLocale()
  const english = language === 'EN'

  return (
    <section className="work-together">
      <h2><span>let’s</span> work together</h2>
      <div className="work-grid">
        {cards.map((card) => (
          <div className="work-card photo-frame" key={card.href}>
            <Image src={card.src} alt={card.alt} fill sizes="(max-width: 1000px) 92vw, 30vw" />
            <Link className="work-pill" href={card.href}>{english ? card.en : card.de}</Link>
          </div>
        ))}
      </div>
    </section>
  )
}
