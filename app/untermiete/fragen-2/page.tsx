import type { Metadata } from 'next'
import { WowSubletFaq } from '@/components/wow-sublet-faq'
import { subletMoreQuestions } from '@/lib/sublet'

export const metadata: Metadata = {
  title: 'Weitere Fragen zur Untervermietung',
}

export default function SubletMoreQuestionsPage() {
  return (
    <WowSubletFaq
      title="10 Fragen zur Untermiete"
      intro="Die Untermiete wird in der Schweiz immer beliebter, vor allem in Städten, in denen der Wohnraum knapp ist. Mieter entscheiden sich immer häufiger, ihre Wohnung während eines Auslandaufenthaltes unterzuvermieten. Der Vorteil liegt auf der Hand: Nach dem Auslandaufenthalt kannst Du in Deine Wohnung zurückkehren und musst Deine Traumwohnung nicht aufgeben. Durch die Untermiete werden Deine Ausgaben für die Wohnung gedeckt."
      questions={subletMoreQuestions}
      heroSrc="/images/sublet-faq-hero.jpg"
      heroAlt="Frau öffnet die Tür zu einem möblierten Apartment"
    />
  )
}
