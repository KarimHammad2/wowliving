'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Arrow } from './icons'

export function ApartmentImageCarousel({
  images,
  alt,
  sizes,
  index: indexProp,
  onIndexChange,
  onImageClick,
}: {
  images: string[]
  alt: string
  sizes: string
  index?: number
  onIndexChange?: (index: number) => void
  onImageClick?: () => void
}) {
  const [internal, setInternal] = useState(0)
  const index = indexProp ?? internal
  const count = images.length
  const current = images[index] ?? images[0]
  function step(delta: number) {
    if (count < 2) return
    const next = (index + delta + count) % count
    onIndexChange?.(next)
    if (indexProp === undefined) setInternal(next)
  }
  return (
    <>
      <Image src={current} alt={alt} fill sizes={sizes} onClick={onImageClick} />
      {count > 1 ? (
        <div className="card-arrows">
          <button type="button" aria-label="Vorheriges Bild" onClick={(event) => { event.preventDefault(); event.stopPropagation(); step(-1) }}>
            <Arrow direction="left" size={40} strokeWidth={2} />
          </button>
          <button type="button" aria-label="Nächstes Bild" onClick={(event) => { event.preventDefault(); event.stopPropagation(); step(1) }}>
            <Arrow direction="right" size={40} strokeWidth={2} />
          </button>
        </div>
      ) : null}
    </>
  )
}
