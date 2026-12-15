'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { aboutCopy, team } from '@/lib/about'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

function AboutFilm({ title }: { title: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="about-film photo-frame">
      {playing ? (
        <iframe
          className="about-film-frame"
          src="https://www.youtube.com/embed/3oMB32l8944?autoplay=1"
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" className="about-film-play" onClick={() => setPlaying(true)} aria-label={title}>
          <img src="/images/about/video.jpg" alt="" />
          <span className="about-film-icon" aria-hidden="true">
            <span />
          </span>
        </button>
      )}
    </div>
  )
}

export function WowAbout() {
  const { language } = useLocale()
  const copy = aboutCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'

  return (
    <>
      <main className="wow-container inner-main about-main">
        <section className="about-hero photo-frame">
          <Image src="/images/about/hero.jpg" alt={copy.heroAlt} fill priority sizes="(max-width: 800px) 92vw, 1380px" />
        </section>

        <h1>{copy.title}</h1>
        <p className="about-lead">{copy.lead}</p>

        <ul className="about-stats">
          {copy.stats.map(([value, label]) => (
            <li key={label}>
              <span>{value}</span>
              {label}
            </li>
          ))}
        </ul>

        <section className="about-stairs photo-frame">
          <Image src="/images/about/stairs.jpg" alt={copy.stairsAlt} fill sizes="(max-width: 800px) 92vw, 1380px" style={{ objectPosition: 'center 62%' }} />
          <p>{copy.love}</p>
        </section>

        <h2>{copy.team}</h2>
        <ul className="about-team">
          {team.map((person) => (
            <li className="about-person photo-frame" key={person.name}>
              <Image src={person.image} alt={person.name} fill sizes="(max-width: 800px) 92vw, 680px" style={{ objectPosition: 'center 18%' }} />
              <div className="about-person-copy">
                <h3>{person.name}</h3>
                {person.role.split('\n').map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <section className="about-quote">
          <p>
            <strong>{copy.quoteName}</strong>
          </p>
          <p>{copy.quoteIntro}</p>
          <p>
            <strong>{copy.quote}</strong>
          </p>
          <p>
            {copy.quoteBody}
            <a href="mailto:mail@wowliving.ch?subject=Spontanbewerbung">{copy.quoteApply}</a>
            {copy.quoteAfter}
          </p>
        </section>

        <h2>{copy.why}</h2>
        <AboutFilm title={copy.film} />
        <Link className="about-philosophy" href="/philosophy">{copy.philosophy}</Link>

        <WowFooter copy={locale} />
      </main>
    </>
  )
}
