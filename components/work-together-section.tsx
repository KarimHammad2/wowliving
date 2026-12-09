import Image from 'next/image'
import Link from 'next/link'

const cards = [
  { src: '/images/work-together-interior.webp', alt: 'WOW Living Apartment', href: '/untermiete', label: 'Untermiete' },
  { src: '/images/work-together-team.webp', alt: 'WOW Living Team', href: '/concept', label: 'Konzept' },
  { src: '/images/work-together-chair.webp', alt: 'WOW Living Apartment armchair', href: '/partner', label: 'Partner up' },
] as const

export function WorkTogetherSection() {
  return (
    <section className="work-together">
      <h2><span>let’s</span> work together</h2>
      <div className="work-grid">
        {cards.map((card) => (
          <div className="work-card photo-frame" key={card.href}>
            <Image src={card.src} alt={card.alt} fill sizes="(max-width: 700px) 92vw, 30vw" />
            <Link className="work-pill" href={card.href}>{card.label}</Link>
          </div>
        ))}
      </div>
    </section>
  )
}
