import type { Metadata } from 'next'
import { SubletSignupPage } from '@/components/sublet-signup-page'

export const metadata: Metadata = {
  title: 'Anmeldung',
  description: 'Melde deine Wohnung zur Untermiete bei WOW Living an.',
}

export default function SubletSignupRoute() {
  return <SubletSignupPage />
}
