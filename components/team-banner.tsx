import Image from 'next/image'
import type { ReactNode } from 'react'

export function TeamBanner({
  src,
  alt,
  title,
  className = '',
}: {
  src: string
  alt: string
  title?: ReactNode
  className?: string
}) {
  return (
    <section className={`team-banner photo-frame ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 800px) 92vw, 1440px" style={{ objectPosition: 'center 30%' }} />
      {title && <h2>{title}</h2>}
    </section>
  )
}
