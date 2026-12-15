'use client'

import Image from 'next/image'
import Link from 'next/link'
import { podcastCopy, podcastEpisodes } from '@/lib/podcast'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

export function WowPodcast() {
  const { language } = useLocale()
  const copy = podcastCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'

  return (
    <>
      <main className="wow-container inner-main podcast-main">
        <section className="podcast-hero photo-frame">
          <Image
            src="/images/podcast-hero.jpg"
            alt={copy.heroAlt}
            fill
            priority
            sizes="(max-width: 800px) 92vw, 1380px"
          />
        </section>

        <h1>{copy.title}</h1>
        <p className="podcast-lead">{copy.lead}</p>

        <div className="podcast-episodes">
          {podcastEpisodes.map((episode) => (
            <article className="podcast-episode" key={episode.title}>
              <h2>Episode {episode.number}</h2>
              <div className="podcast-card">
                <h3>{episode.title}</h3>
                {episode.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <Link className="podcast-more" href="/about">{copy.more}</Link>
        <WowFooter copy={locale} />
      </main>
    </>
  )
}
