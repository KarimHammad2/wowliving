import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

export function HeroBanner({
  src,
  alt,
  title,
  action,
  className = 'home-hero',
  priority = false,
  position = 'center 40%',
}: {
  src: string
  alt: string
  title?: ReactNode
  action?: { href: string; label: string }
  className?: string
  priority?: boolean
  position?: string
}) {
  return (
    <section className={`${className} photo-frame`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 800px) 92vw, 1440px" style={{ objectPosition: position }} />
      {(title || action) && (
        <div className={className.includes('concept') ? 'concept-copy' : 'hero-copy'}>
          {title}
          {action && <Link className="outline-button" href={action.href}>{action.label}</Link>}
        </div>
      )}
    </section>
  )
}

export function ConceptBanner() {
  return (
    <HeroBanner
      className="concept-banner"
      src="/images/hero-concept.jpg"
      alt="Gast im WOW Living Apartment am Fenster"
      position="center 55%"
      title={<h2>Für Menschen die zu lange bleiben, um in einem Hotel zu leben, und nicht lange genug für eine permanente Wohnung.</h2>}
      action={{ href: '/concept', label: 'Konzept' }}
    />
  )
}
