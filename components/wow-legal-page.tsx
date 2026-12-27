'use client'

import Image from 'next/image'
import { agbCopy, impressumCopy } from '@/lib/legal'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

export function WowImpressumPage() {
  const { language } = useLocale()
  return (
    <main className="wow-container inner-main impressum-main">
      <section className="photo-frame impressum-hero">
        <Image src="/images/impressum-hero.jpg" alt="" fill priority sizes="(max-width: 800px) 92vw, 1440px" />
      </section>
      <h1>{impressumCopy.title}</h1>
      <article className="legal-panel legal-panel--impressum">
        <h2>{impressumCopy.responsibleTitle}</h2>
        <p>
          {impressumCopy.company}
          <br />
          {impressumCopy.street}
          <br />
          {impressumCopy.city}
        </p>
        <p>
          <a href="tel:+41415523333">{impressumCopy.phone}</a>
          <br />
          <a href="mailto:mail@wowliving.ch">{impressumCopy.email}</a>
        </p>
        <p className="legal-panel-spacer" aria-hidden="true"><br /></p>
        {impressumCopy.sections.map((section) => (
          <section key={section.title}>
            {section.headingLevel === 'h2' ? <h2>{section.title}</h2> : <h3>{section.title}</h3>}
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
      </article>
      <WowFooter copy={language === 'EN' ? 'en' : 'de'} />
    </main>
  )
}

export function WowAgbPage() {
  const { language } = useLocale()
  const copy = agbCopy[language]
  return (
    <main className="wow-container inner-main agb-main">
      <section className="photo-frame agb-hero">
        <Image src="/images/agb-hero.jpg" alt="" fill priority sizes="(max-width: 800px) 92vw, 1440px" />
      </section>
      <h1 className="agb-title">
        {copy.titleLead} <span>{copy.titleAccent}</span>
      </h1>
      <section className="legal-panel legal-panel--agb">
        <p>{copy.intro}</p>
        <div className="legal-downloads">
          {copy.files.map((file) => (
            <a key={file.href} className="wow-button" href={file.href} target="_blank" rel="noreferrer" aria-label={file.label}>
              {file.label.replaceAll('_', '_\u200b')}
            </a>
          ))}
        </div>
      </section>
      <WowFooter copy={language === 'EN' ? 'en' : 'de'} />
    </main>
  )
}
