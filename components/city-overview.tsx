import Image from 'next/image'
import { cityNameFromSlug, cityPageContent } from '@/lib/site'
import { CityInformationPanel } from './city-information-panel'
import { TeamBanner } from './team-banner'
import { WowButton } from './wow-button'
import { CityNavigation } from './city-navigation'
import { WowFooter } from './wow-footer'

export function CityOverview({ slug }: { slug: string }) {
  const cityName = cityNameFromSlug(slug)
  const content = cityPageContent(slug)
  if (!cityName || !content) return null

  return (
    <>
      <main className="wow-container inner-main">
        <CityNavigation activeCity={cityName} />
        {content.heroImage && (
          <div className="city-photo photo-frame">
            <Image
              src={content.heroImage}
              alt={content.heroAlt ?? `WOW Living Serviced Apartments in ${cityName}`}
              fill
              priority
              sizes="(max-width: 800px) 92vw, 1440px"
              style={{ objectPosition: 'center 45%' }}
            />
          </div>
        )}
        <h1 className="page-title">Serviced Apartments <span>{cityName}</span></h1>
        <div className="city-intro">{content.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        {content.info && <CityInformationPanel paragraphs={content.info} />}
        {content.hasListings && (
          <WowButton href={`/serviced-apartments/${slug}/apartments`}>Zu den Apartments in {cityName}</WowButton>
        )}
        <TeamBanner
          src="/images/team-banner.jpg"
          alt="Zwei Mitglieder des WOW Living Teams auf einer Treppe"
          title={<>We love our job.<br />Thats why you will love us!</>}
        />
        <WowFooter />
      </main>
    </>
  )
}