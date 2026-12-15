import type { Metadata } from 'next'
import { WowSubletFaq } from '@/components/wow-sublet-faq'
import { subletQuestions } from '@/lib/sublet'

export const metadata: Metadata = {
  title: 'Fragen zur Untervermietung',
}

export default function SubletQuestionsPage() {
  return <WowSubletFaq title="Fragen zur Untermiete" questions={subletQuestions} />
}
