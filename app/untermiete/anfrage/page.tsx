import type { Metadata } from 'next'
import Link from 'next/link'
import { SubletHero } from '@/components/sublet-hero'
import { SubletSignupForm } from '@/components/sublet-signup-form'
import { WowFooter } from '@/components/wow-footer'
import { phoneDisplay, phoneHref } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Anmeldung',
  description: 'Melde deine Wohnung zur Untermiete bei WOW Living an.',
}

export default function SubletSignupPage() {
  return (
    <>
      <main className="wow-container sublet-main">
        <SubletHero
          src="/images/sublet-signup.jpg"
          alt="Möbliertes Apartment zur Untermiete"
          title="Keine Lust Felder auszufüllen?"
          subtitle={<>– easy ruf uns an: <Link href={phoneHref}>{phoneDisplay}</Link></>}
        />
        <h1>Deine Wohnung zur Untermiete anmelden</h1>
        <SubletSignupForm />
        <WowFooter />
      </main>
    </>
  )
}
