import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'

export function SubletHero({
  src,
  alt,
  title,
  subtitle,
}: {
  src: string
  alt: string
  title: string
  subtitle: ReactNode
}) {
  return (
    <div className="sublet-hero-wrap">
      <div className="sublet-hero photo-frame">
        <Image src={src} alt={alt} fill priority sizes="(max-width: 800px) 92vw, 1380px" />
      </div>
      <div className="sublet-hero-caption">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  )
}

export function SubletCta({ href, children, tight = false }: { href: string; children: ReactNode; tight?: boolean }) {
  return (
    <Link className={`sublet-cta${tight ? ' sublet-cta--tight' : ''}`} href={href}>
      {children}
    </Link>
  )
}
