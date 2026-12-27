import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { phoneHref } from '@/lib/site'

function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60.44 60.44" aria-hidden="true">
      <path
        fill="#9b5a74"
        d="M58.245 2.901 45.968.072a2.851 2.851 0 0 0-3.246 1.641l-5.666 13.221a2.826 2.826 0 0 0 .815 3.305l7.154 5.855a43.749 43.749 0 0 1-20.919 20.918l-5.855-7.153a2.83 2.83 0 0 0-3.305-.815L1.725 42.71a2.867 2.867 0 0 0-1.653 3.258l2.829 12.277a2.832 2.832 0 0 0 2.762 2.2A54.767 54.767 0 0 0 60.441 5.668a2.83 2.83 0 0 0-2.196-2.767Z"
      />
    </svg>
  )
}

export function SubletHero({
  src,
  alt,
  title,
  subtitle,
  tall = false,
  phone = false,
}: {
  src: string
  alt: string
  title: string
  subtitle: ReactNode
  tall?: boolean
  phone?: boolean
}) {
  const caption = (
    <>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {phone ? <PhoneIcon /> : null}
    </>
  )

  return (
    <div className="sublet-hero-wrap">
      <div className={`sublet-hero photo-frame${tall ? ' sublet-hero--tall' : ''}`}>
        <Image src={src} alt={alt} fill priority sizes="(max-width: 800px) 92vw, 1380px" />
      </div>
      {phone ? (
        <a className="sublet-hero-caption sublet-hero-caption--phone" href={phoneHref}>
          {caption}
        </a>
      ) : (
        <div className="sublet-hero-caption">{caption}</div>
      )}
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
