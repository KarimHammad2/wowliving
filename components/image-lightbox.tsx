'use client'

import { useEffect } from 'react'
import { Arrow } from './icons'

export function ImageLightbox({
  images,
  index,
  alt,
  onClose,
  onIndexChange,
}: {
  images: string[]
  index: number
  alt: string
  onClose: () => void
  onIndexChange: (index: number) => void
}) {
  const count = images.length
  const current = images[index] ?? images[0]

  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight' && count > 1) onIndexChange((index + 1) % count)
      if (event.key === 'ArrowLeft' && count > 1) onIndexChange((index - 1 + count) % count)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [count, index, onClose, onIndexChange])

  return (
    <div className="image-lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={onClose}>
      <button className="image-lightbox-close" type="button" aria-label="Schliessen" onClick={onClose}>
        ×
      </button>
      {count > 1 && (
        <button
          className="image-lightbox-nav image-lightbox-nav--prev"
          type="button"
          aria-label="Vorheriges Bild"
          onClick={(event) => {
            event.stopPropagation()
            onIndexChange((index - 1 + count) % count)
          }}
        >
          <Arrow direction="left" />
        </button>
      )}
      <img
        src={current}
        alt={alt}
        onClick={(event) => event.stopPropagation()}
      />
      {count > 1 && (
        <button
          className="image-lightbox-nav image-lightbox-nav--next"
          type="button"
          aria-label="Nächstes Bild"
          onClick={(event) => {
            event.stopPropagation()
            onIndexChange((index + 1) % count)
          }}
        >
          <Arrow direction="right" />
        </button>
      )}
    </div>
  )
}
