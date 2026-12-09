import Image from 'next/image'
import Link from 'next/link'
import { WowButton } from './wow-button'
import { WowFooter } from './wow-footer'
import { WowHeader } from './wow-header'

export function WowInfoPage({ title, isContact = false }: { title: string; isContact?: boolean }) {
  return <>
      <WowHeader />
    <main className="wow-container inner-main info-main">
      <section className="photo-frame info-hero">
        <Image src="/images/hero-concept.jpg" alt="Einblick in ein möbliertes WOW Living Apartment" fill priority sizes="(max-width: 800px) 92vw, 1440px" />
        <h1>{title}</h1>
      </section>
      <section className="info-panel" aria-label={title}>
        {isContact ? <>
          <p>Kontaktieren Sie uns telefonisch.</p>
          <WowButton href="tel:+41415523333">+41 41 552 33 33</WowButton>
        </> : <p>Weitere Informationen folgen.</p>}
        <Link className="outline-button outline-button--mauve" href="/serviced-apartments/basel">Zu den Serviced Apartments</Link>
      </section>
      <WowFooter />
    </main>
  </>
}
