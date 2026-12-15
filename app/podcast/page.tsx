import type { Metadata } from 'next'
import { WowPodcast } from '@/components/wow-podcast'

export const metadata: Metadata = {
  title: 'Living in a Podcast',
  description: 'Ein Podcast über Serviced Apartments. Wir interviewen Gäste aus der Branche und greifen wichtige Themen des Serviced Living auf.',
}

export default function PodcastPage() {
  return <WowPodcast />
}
