'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { conceptCopy } from '@/lib/concept'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

function ConceptCard({ paragraphs, limited = false }: { paragraphs: readonly string[]; limited?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [overflows, setOverflows] = useState(limited)
  const collapsed = limited && overflows && !open

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || !limited || open) return
    setOverflows(node.scrollHeight > node.clientHeight + 8)
  }, [limited, open, paragraphs])

  function toggle(event: MouseEvent<HTMLDivElement> | KeyboardEvent<HTMLDivElement>) {
    if (!limited || !overflows) return
    if ('key' in event && event.key !== 'Enter' && event.key !== ' ') return
    if ('key' in event) event.preventDefault()
    const node = event.currentTarget
    setOpen((current) => {
      if (current) requestAnimationFrame(() => node.scrollIntoView({ block: 'start' }))
      return !current
    })
  }

  return (
    <div
      ref={ref}
      className={`concept-card${collapsed ? ' is-collapsed' : ''}`}
      {...(limited && (overflows || open)
        ? {
            role: 'button' as const,
            tabIndex: 0,
            'aria-expanded': open,
            onClick: toggle,
            onKeyDown: toggle,
          }
        : {})}
    >
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  )
}

function ConceptFilm({ title, videoId }: { title: string; videoId: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="concept-film photo-frame">
      {playing ? (
        <iframe
          className="concept-film-frame"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="concept-film-play" onClick={() => setPlaying(true)} aria-label={title}>
          <img src="/images/concept-video.jpg" alt="" />
          <svg className="concept-film-icon" viewBox="0 0 86.622 86.622" aria-hidden="true">
            <path d="M43.311 0a43.311 43.311 0 1 0 43.314 43.311A43.331 43.331 0 0 0 43.311 0Zm-8.662 62.8V23.825l25.986 19.486Z" />
          </svg>
        </button>
      )}
    </div>
  )
}

export function WowConcept() {
  const { language } = useLocale()
  const copy = conceptCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'

  return (
    <>
      <main className="concept-main">
        <div className={`concept-hero-wrap${copy.heroTitle ? ' concept-hero-wrap--caption' : ''}`}>
          <section className="concept-hero photo-frame">
            <Image src="/images/concept-hero.jpg" alt={copy.heroAlt} fill priority sizes="(max-width: 800px) 92vw, 1580px" />
          </section>
          {copy.heroTitle ? (
            <div className="concept-hero-caption">
              <h2>{copy.heroTitle}</h2>
              <p>{copy.heroText}</p>
            </div>
          ) : null}
        </div>

        <h1>
          {copy.titleBefore}
          {copy.titleAccent ? <span className="concept-accent">{copy.titleAccent}</span> : null}
          {copy.titleAfter}
        </h1>

        <ConceptCard paragraphs={[copy.intro]} />

        <h2>{copy.conceptTitle}</h2>
        <ConceptCard key={`${language}-concept`} paragraphs={copy.concept} limited />

        <h2>{copy.videoTitle}</h2>
        <ConceptFilm key={copy.videoId} title={copy.videoTitle} videoId={copy.videoId} />

        <h2>{copy.workTitle}</h2>
        <ul className="concept-pillars">
          {copy.pillars.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>

        <h2>{copy.pillars[0]}</h2>
        <ConceptCard paragraphs={copy.flexible} />

        <h2>{copy.pillars[1]}</h2>
        <ConceptCard paragraphs={copy.digital} />

        <h2>{copy.pillars[2]}</h2>
        <ConceptCard key={`${language}-personal`} paragraphs={copy.personal} limited />

        <Link className="concept-philosophy" href="/philosophy">
          {copy.philosophy}
        </Link>

        <WowFooter
          copy={locale}
          headline={
            copy.footerTitle ? (
              <>
                {copy.footerTitle.map((line, index) => (
                  <span key={line}>
                    {index > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </>
            ) : undefined
          }
          actionLabel={copy.footerAction || undefined}
        />
      </main>
    </>
  )
}
