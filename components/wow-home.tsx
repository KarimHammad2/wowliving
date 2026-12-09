import { ConceptBanner, HeroBanner } from './hero-banner'
import { FeaturedApartmentGrid } from './featured-apartment-grid'
import { IncludedServices } from './included-services'
import { WorkTogetherSection } from './work-together-section'
import { WowFooter } from './wow-footer'
import { WowHeader } from './wow-header'

export function WowHome() {
  return (
    <>
      <WowHeader />
      <main className="wow-container home-main">
        <HeroBanner
          src="/images/hero-home.jpg"
          alt="Gast mit Smartphone in einem WOW Living Apartment"
          priority
          position="center 42%"
          title={<h1>Auf der Suche nach einem Serviced Apartment?<br />Kein Problem.</h1>}
          action={{ href: '/serviced-apartments/basel/apartments', label: 'Suchen' }}
        />
        <FeaturedApartmentGrid />
        <ConceptBanner />
        <IncludedServices />
        <WorkTogetherSection />
        <WowFooter />
      </main>
    </>
  )
}
