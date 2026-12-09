'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Arrow } from './icons'

export function ApartmentImageCarousel({
  images,
  alt,
  sizes,
}: {
  images: string[]
  alt: string
  sizes: string
}) {
  const [index, setIndex] = useState(0)
  const count = images.length
  const current = images[index] ?? images[0]
  function step(delta: number) {
    if (count < 2) return
    setIndex((value) => (value + delta + count) % count)
  }
  return (
    <>
      <Image src={current} alt={alt} fill sizes={sizes} />
      <div className="card-arrows">
        <button type="button" aria-label="Vorheriges Bild" disabled={count < 2} onClick={(event) => { event.preventDefault(); event.stopPropagation(); step(-1) }}>
          <Arrow direction="left" />
        </button>
        <button type="button" aria-label="Nächstes Bild" disabled={count < 2} onClick={(event) => { event.preventDefault(); event.stopPropagation(); step(1) }}>
          <Arrow direction="right" />
        </button>
      </div>
    </>
  )
}
