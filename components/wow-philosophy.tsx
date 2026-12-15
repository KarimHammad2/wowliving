'use client'

import Image from 'next/image'
import Link from 'next/link'
import { philosophyCopy } from '@/lib/philosophy'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

export function WowPhilosophy() {
  const { language } = useLocale()
  const copy = philosophyCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'

  return (
    <>
      <main className="philosophy-main">
        <section className="philosophy-hero photo-frame">
          <Image src="/images/philosophy/hero.jpg" alt={copy.heroAlt} fill priority sizes="(max-width: 700px) 92vw, 1580px" />
        </section>

        <h1>{copy.title}</h1>
        <p className="philosophy-lead">{copy.intro}</p>

        <div className="philosophy-grid">
          {copy.senses.map((sense) => (
            <article key={sense.title} className={`philosophy-sense${sense.wide ? ' philosophy-sense--wide' : ''}`}>
              <figure className="philosophy-photo">
                <Image src={sense.image} alt={sense.alt} fill sizes={sense.wide ? '(max-width: 1000px) 92vw, 1580px' : '(max-width: 1000px) 92vw, 780px'} />
                <figcaption>
                  <strong>{sense.title}</strong>
                  {sense.subtitle}
                </figcaption>
              </figure>
              <p>{sense.text}</p>
            </article>
          ))}
        </div>

        {copy.team ? (
          <Link className="philosophy-team" href="/about">
            {copy.team}
          </Link>
        ) : null}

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
