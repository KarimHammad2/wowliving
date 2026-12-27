import type { Metadata } from 'next'
import { SubletCta } from '@/components/sublet-hero'
import { WowSubletFaq } from '@/components/wow-sublet-faq'
import { subletQuestions } from '@/lib/sublet'

export const metadata: Metadata = {
  title: 'Fragen zur Untervermietung',
}

export default function SubletQuestionsPage() {
  return (
    <WowSubletFaq
      title="Fragen zur Untermiete"
      questions={subletQuestions}
      heroSrc="/images/sublet-questions-hero.jpg"
      heroAlt="Frau sitzt in einem Sessel in einem möblierten Apartment"
      heroTall
      extraCta={<SubletCta href="/untermiete/fragen-2">10 weitere Fragen zur Untermiete</SubletCta>}
    />
  )
}
