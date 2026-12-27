import Image from 'next/image'
import type { ReactNode } from 'react'
import { subletSignupPath, type SubletQuestion } from '@/lib/sublet'
import { SubletCta } from './sublet-hero'
import { SubletVideo } from './sublet-video'
import { WowFooter } from './wow-footer'

export function WowSubletFaq({
  title,
  intro,
  questions,
  heroSrc,
  heroAlt,
  heroTall = false,
  extraCta,
}: {
  title: string
  intro?: ReactNode
  questions: SubletQuestion[]
  heroSrc: string
  heroAlt: string
  heroTall?: boolean
  extraCta?: ReactNode
}) {
  return (
    <main className="wow-container sublet-main sublet-faq-main">
      <div className={`sublet-faq-hero photo-frame${heroTall ? ' sublet-faq-hero--tall' : ''}`}>
        <Image src={heroSrc} alt={heroAlt} fill priority sizes="(max-width: 800px) 92vw, 1380px" />
      </div>
      <h1>{title}</h1>
      {intro ? <div className="sublet-faq-intro">{intro}</div> : null}
      <div className="sublet-faq-list">
        {questions.map((item) => (
          <article className="sublet-faq-item" id={item.id} key={item.id}>
            <h2>{item.question}</h2>
            <div className="sublet-answer">
              {item.blocks.map((block, index) =>
                block.type === 'ul' ? (
                  <ul key={index}>
                    {block.items.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={index}>{block.text}</p>
                ),
              )}
            </div>
          </article>
        ))}
      </div>
      <SubletCta href={subletSignupPath}>Kontaktiere uns jetzt. Hier deine Wohnung anmelden.</SubletCta>
      <SubletVideo poster="/images/sublet-faq-video.jpg" />
      {extraCta}
      <WowFooter />
    </main>
  )
}
