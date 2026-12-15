import Image from 'next/image'
import Link from 'next/link'
import { WowFooter } from './wow-footer'

export function WowInfoPage({ title }: { title: string }) {
  return <>
    <main className="wow-container inner-main info-main">
      <section className="photo-frame info-hero">
        <Image src="/images/hero-concept.jpg" alt="Einblick in ein möbliertes WOW Living Apartment" fill priority sizes="(max-width: 800px) 92vw, 1440px" />
        <h1>{title}</h1>
      </section>
      <section className="info-panel" aria-label={title}>
        <p>Weitere Informationen folgen.</p>
        <Link className="outline-button outline-button--mauve" href="/serviced-apartments/basel">Zu den Serviced Apartments</Link>
      </section>
      <WowFooter />
    </main>
  </>
}
