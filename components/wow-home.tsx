'use client'

import { ConceptBanner, HeroBanner } from './hero-banner'
import { FeaturedApartmentGrid } from './featured-apartment-grid'
import { IncludedServices } from './included-services'
import { WorkTogetherSection } from './work-together-section'
import { WowFooter } from './wow-footer'
import { useLocale } from './locale-provider'

export function WowHome() {
  const { language } = useLocale()
  const english = language === 'EN'

  return (
    <main className="wow-container home-main">
      <HeroBanner
        src="/images/hero-home.jpg"
        alt={english ? 'Guest with a smartphone in a WOW Living apartment' : 'Gast mit Smartphone in einem WOW Living Apartment'}
        priority
        title={
          <h1>
            {english ? (
              <>Looking for a serviced apartment?<br />No problem.</>
            ) : (
              <>Auf der Suche nach einem Serviced Apartment?<br />Kein Problem.</>
            )}
          </h1>
        }
        action={{ href: '/serviced-apartments', label: english ? 'Search' : 'Suchen' }}
      />
      <FeaturedApartmentGrid />
      <ConceptBanner />
      <IncludedServices />
      <WorkTogetherSection />
      <WowFooter copy={english ? 'en' : 'de'} />
    </main>
  )
}
