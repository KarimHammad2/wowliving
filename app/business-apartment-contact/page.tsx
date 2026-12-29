import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Say hello',
  description: 'Say hello to WOW Living. Partner up, ask a question, or request information.',
}

export default function BusinessApartmentContactPage() {
  redirect('/contact')
}
