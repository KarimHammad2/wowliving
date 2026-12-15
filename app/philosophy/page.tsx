import type { Metadata } from 'next'
import { WowPhilosophy } from '@/components/wow-philosophy'

export const metadata: Metadata = {
  title: 'Philosophie',
  description: 'Der Gast als Mensch: ein Aufenthalt, der alle Sinne anspricht.',
}

export default function PhilosophyPage() {
  return <WowPhilosophy />
}
