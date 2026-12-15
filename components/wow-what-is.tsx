'use client'

import Image from 'next/image'
import { useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { whatIsCopy } from '@/lib/what-is'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

function WhatCard({
  paragraphs = [],
  items,
  limited = false,
}: {
  paragraphs?: readonly string[]
  items?: readonly string[]
  limited?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [overflows, setOverflows] = useState(limited)
  const collapsed = limited && overflows && !open

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || !limited || open) return
    setOverflows(node.scrollHeight > node.clientHeight + 8)
  }, [limited, open, paragraphs, items])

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
      {items ? (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

function WhatPhoto({ src, alt, className, priority = false }: { src: string; alt: string; className: string; priority?: boolean }) {
  return (
    <section className={`photo-frame ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 800px) 92vw, 1400px" />
    </section>
  )
}

export function WowWhatIs() {
  const { language } = useLocale()
  const copy = whatIsCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'

  return (
    <>
      <main className="what-main">
        <div className="what-intro">
          <WhatPhoto src="/images/what-is/hero.jpg" alt={copy.heroAlt} className="what-hero" priority />
          <h1>{copy.title}</h1>
        </div>

        <WhatCard paragraphs={[copy.intro]} />

        <WhatPhoto src="/images/what-is/bedroom.jpg" alt={copy.bedroomAlt} className="what-photo" />

        <section className="what-block">
          <h2>{copy.hotelsTitle}</h2>
          <WhatCard key={`${language}-hotels`} paragraphs={copy.hotels} limited />
        </section>

        <WhatPhoto src="/images/what-is/lifestyle.jpg" alt={copy.lifestyleAlt} className="what-film" />

        <section className="what-block">
          <h2>{copy.homeTitle}</h2>
          <WhatCard paragraphs={[copy.home]} />
        </section>

        <WhatPhoto src="/images/what-is/living.jpg" alt={copy.livingAlt} className="what-photo" />

        <section className="what-block">
          <h2>{copy.advantagesTitle}</h2>
          <WhatCard key={`${language}-advantages`} paragraphs={copy.advantages} limited />
        </section>

        <section className="what-block">
          <h2>{copy.servicesTitle}</h2>
          <WhatCard key={`${language}-services`} items={copy.services} limited />
        </section>

        <WhatPhoto src="/images/what-is/arch.jpg" alt={copy.archAlt} className="what-photo" />

        <p className="what-close">{copy.close}</p>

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
