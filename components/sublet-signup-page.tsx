'use client'

import { phoneDisplay } from '@/lib/site'
import { subletSignupCopy } from '@/lib/sublet'
import { useLocale } from './locale-provider'
import { SubletHero } from './sublet-hero'
import { SubletSignupForm } from './sublet-signup-form'
import { WowFooter } from './wow-footer'

export function SubletSignupPage() {
  const { language } = useLocale()
  const copy = subletSignupCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'

  return (
    <main className="wow-container sublet-main sublet-signup-main">
      <SubletHero
        src="/images/sublet-signup.jpg"
        alt={copy.heroAlt}
        title={copy.callTitle}
        subtitle={<>{copy.callText} <span className="phone-nowrap">{phoneDisplay}</span></>}
        tall
        phone
      />
      <h1>
        {copy.titleBefore}
        <span>{copy.titleAccent}</span>
        {copy.titleAfter}
      </h1>
      <SubletSignupForm />
      <WowFooter copy={locale} />
    </main>
  )
}
