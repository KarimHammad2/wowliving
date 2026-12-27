'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ApartmentImageCarousel } from './apartment-image-carousel'
import { ImageLightbox } from './image-lightbox'

export function ApartmentGallery({
  images,
  alt,
}: {
  images: string[]
  alt: string
}) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)

  return (
    <div className="detail-photo">
      <ApartmentImageCarousel
        images={images}
        alt={alt}
        sizes="(max-width: 800px) 92vw, 52vw"
        index={index}
        onIndexChange={setIndex}
        onImageClick={() => setOpen(true)}
      />
      {open && (
        <ImageLightbox
          images={images}
          index={index}
          alt={alt}
          onClose={() => setOpen(false)}
          onIndexChange={setIndex}
        />
      )}
    </div>
  )
}

export function FloorPlanButton({
  src,
  alt,
}: {
  src: string
  alt: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="detail-plan">
      <button className="detail-plan-open" type="button" aria-label={alt} onClick={() => setOpen(true)}>
        <Image src={src} alt={alt} fill sizes="(max-width: 800px) 92vw, 46vw" />
      </button>
      {open && (
        <ImageLightbox
          images={[src]}
          index={0}
          alt={alt}
          onClose={() => setOpen(false)}
          onIndexChange={() => undefined}
        />
      )}
    </div>
  )
}
