import Image from 'next/image'
import { FAQSection } from './faq-section'
import { TeamBanner } from './team-banner'
import { WowButton } from './wow-button'
import { WowFooter } from './wow-footer'
import { WowHeader } from './wow-header'

export function WowFaq() {
  return (
    <>
      <WowHeader />
      <main className="wow-container inner-main">
        <section className="faq-page-hero photo-frame">
          <Image src="/images/faq-hero.jpg" alt="Essbereich in einem WOW Living Apartment" fill priority sizes="(max-width: 800px) 92vw, 1440px" style={{ objectPosition: 'center 60%' }} />
          <h1>Die 10 häufigsten Fragen kurz und knapp beantwortet</h1>
        </section>
        <FAQSection />
        <WowButton href="/serviced-apartments/basel/apartments">Zu den Apartments</WowButton>
        <TeamBanner className="faq-team" src="/images/faq-team-banner.jpg" alt="Das WOW Living Team auf einer Treppe" title={<>Die 10 häufigsten Fragen kurz und<br />knapp beantwortet</>} />
        <WowFooter />
      </main>
    </>
  )
}
