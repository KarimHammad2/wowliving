'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { SocialIcon } from '@/components/hamburger-menu'
import { useLocale } from '@/components/locale-provider'
import {
  cities,
  cityPath,
  footerGroups,
  includedServices,
  menuPrimary,
  menuSecondary,
  phoneDisplay,
  phoneHref,
  serviceRows,
} from '@/lib/site'
import styles from './version-three.module.css'

const services = serviceRows
  .flat()
  .map((label) => includedServices[label])
  .filter((service) => service.description)

const chapters = ['titel', 'orte', 'wohnungen', 'konzept', 'einblicke', 'preis'] as const

type Lang = 'de' | 'en'

const chapterLabel: Record<Lang, Record<(typeof chapters)[number], string>> = {
  de: {
    titel: 'Titel',
    orte: 'Städte',
    wohnungen: 'Wohnungen',
    konzept: 'Konzept',
    einblicke: 'Einblicke',
    preis: 'Im Preis',
  },
  en: {
    titel: 'Cover',
    orte: 'Cities',
    wohnungen: 'Homes',
    konzept: 'Concept',
    einblicke: 'Inside',
    preis: 'Included',
  },
}

const navEn: Record<string, string> = {
  'Über uns': 'About us',
  Konzept: 'Concept',
  'Partner up': 'Partner up',
  Philosophie: 'Philosophy',
  Kontakt: 'Contact',
  'Serviced Apartments': 'Serviced apartments',
  'Business Apartments': 'Business apartments',
  Untermiete: 'Subletting',
  'Living in a Podcast': 'Living in a Podcast',
  News: 'News',
  'Was ist ein Serviced Apartment?': 'What is a serviced apartment?',
  'Q&A': 'Q&A',
}

const serviceEn: Record<string, { label: string; description: string }> = {
  'Zweiwöchentliche Reinigung': {
    label: 'Bi-weekly cleaning',
    description: 'Every second week, our cleaning team looks after your apartment.',
  },
  'Inkl. Nebenkosten': {
    label: 'Utilities included',
    description: 'Building care, the lift, electricity and water are included in the price.',
  },
  'Komplett möbliert': {
    label: 'Fully furnished',
    description: 'Furnished means everything, from the bed and the coffee machine to the linen and the pots.',
  },
  '24/7 Check In': {
    label: '24/7 check-in',
    description:
      'Self check-in is available at every location. On the next working day we visit you in person and answer your questions.',
  },
  'Digitaler WOW Guide': {
    label: 'Digital WOW Guide',
    description: 'Questions about recycling or the laundry room? The WOW Guide has what you need to know about your apartment.',
  },
  'Sonos System': {
    label: 'Sonos system',
    description: 'A proper sound system belongs in a serviced apartment. Our playlists keep the hours easy.',
  },
  'Flexibler Mietvertrag': {
    label: 'Flexible lease',
    description: 'With only 30 days’ notice, the lease stays as flexible as your life.',
  },
  'Wifi & TV': {
    label: 'Wi‑Fi & TV',
    description: 'Every apartment has a high-speed line, ready for home office or the next Netflix marathon.',
  },
}

const homes = [
  {
    place: 'Basel',
    name: 'Rheingasse 25',
    spec: '2.5 rooms · 37 m²',
    specDe: '2.5 Zimmer · 37 m²',
    price: 'CHF 2’500–3’000',
    href: '/serviced-apartments/basel/apartments',
    image: '/images/rheingasse-living.jpg',
    alt: 'Wohnzimmer an der Rheingasse in Basel',
    position: 'center center',
  },
  {
    place: 'Zürich',
    name: '2.5 rooms',
    nameDe: '2.5 Zimmer',
    spec: 'Serviced apartment',
    price: 'On request',
    priceDe: 'Auf Anfrage',
    href: '/serviced-apartments/zurich',
    image: '/images/zurich-25-hi.jpg',
    alt: 'Essbereich mit grüner Pendelleuchte in Zürich',
    position: 'center center',
  },
  {
    place: 'Zürich',
    name: '3.5 rooms',
    nameDe: '3.5 Zimmer',
    spec: 'Serviced apartment',
    price: 'On request',
    priceDe: 'Auf Anfrage',
    href: '/serviced-apartments/zurich',
    image: '/images/zurich-35-hi.jpg',
    alt: 'Wohnzimmer mit Ecksofa in Zürich',
    position: 'center center',
  },
]

const frames = [
  {
    href: '/concept',
    image: '/images/hero-concept.jpg',
    alt: 'Gast im Apartment am Fenster',
    caption: 'Konzept',
    position: 'center 55%',
  },
  {
    href: '/serviced-apartments/basel/apartments',
    image: '/images/basel-hero-hi.jpg',
    alt: 'Wohnzimmer mit blauem Sofa und gelbem Hocker in Basel',
    caption: 'Basel',
    position: 'center center',
  },
  {
    href: '/about',
    image: '/images/team-banner.jpg',
    alt: 'Das Team von WOW Living im Treppenhaus',
    caption: 'Über uns',
    position: 'center 35%',
  },
]

const social = [
  { type: 'in', label: 'LinkedIn', href: 'https://www.linkedin.com/company/wow-living-ag/' },
  { type: 'mail', label: 'Mail', href: 'mailto:mail@wowliving.ch' },
  { type: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCUTrYP3RVQCM-b74wGOaVVA' },
  { type: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/user/31smpi6muwirpdupdls2sazm3jdm' },
] as const

const laterCities = ['Schwyz', 'Zug', 'Luzern', 'Solothurn'] as const

const [lead, ...supporting] = homes

function ServiceMark({ label }: { label: string }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  if (label === 'Zweiwöchentliche Reinigung') {
    return (
      <svg {...common}>
        <path d="M12 3.2 13.3 8.1 18.2 9.4 13.3 10.7 12 15.6 10.7 10.7 5.8 9.4 10.7 8.1Z" />
        <path d="m17.4 14.6.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7Z" />
      </svg>
    )
  }
  if (label === 'Inkl. Nebenkosten') {
    return (
      <svg {...common}>
        <path d="M4.8 20.4V10L12 5.2l7.2 4.8v10.4" />
        <path d="M10 20.4v-5.2h4v5.2" />
        <path d="M8.6 11.4h1.6M13.8 11.4h1.6" />
      </svg>
    )
  }
  if (label === 'Komplett möbliert') {
    return (
      <svg {...common}>
        <path d="M6.2 11.2V9.4A1.8 1.8 0 0 1 8 7.6h8a1.8 1.8 0 0 1 1.8 1.8v1.8" />
        <path d="M4.4 11.2h15.2v4.2a1.4 1.4 0 0 1-1.4 1.4H5.8a1.4 1.4 0 0 1-1.4-1.4v-4.2Z" />
        <path d="M7.2 16.8v2M16.8 16.8v2" />
      </svg>
    )
  }
  if (label === '24/7 Check In') {
    return (
      <svg {...common}>
        <circle cx="8.4" cy="11.2" r="3.3" />
        <path d="M11.4 11.2H20" />
        <path d="M16.8 11.2v2.5M14.2 11.2v1.8" />
      </svg>
    )
  }
  if (label === 'Digitaler WOW Guide') {
    return (
      <svg {...common}>
        <path d="M12 6.2C10.3 5 8.4 4.6 5.6 4.6v13.4c2.8 0 4.7.4 6.4 1.6 1.7-1.2 3.6-1.6 6.4-1.6V4.6c-2.8 0-4.7.4-6.4 1.6Z" />
        <path d="M12 6.2v13.4" />
      </svg>
    )
  }
  if (label === 'Sonos System') {
    return (
      <svg {...common}>
        <rect x="7.2" y="3.8" width="9.6" height="16.4" rx="2" />
        <circle cx="12" cy="9.2" r="1.5" />
        <path d="M9.2 14.8h5.6" />
      </svg>
    )
  }
  if (label === 'Flexibler Mietvertrag') {
    return (
      <svg {...common}>
        <rect x="4.6" y="5.6" width="14.8" height="14" rx="1.4" />
        <path d="M4.6 9.6h14.8" />
        <path d="M8 3.8v3.2M16 3.8v3.2" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M4.6 9.6a10.2 10.2 0 0 1 14.8 0" />
      <path d="M7.4 12.5a6.2 6.2 0 0 1 9.2 0" />
      <path d="M10.1 15.2a2.6 2.6 0 0 1 3.8 0" />
      <circle cx="12" cy="18.2" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

const altEn: Record<string, string> = {
  '/images/rheingasse-living.jpg': 'Living room on Rheingasse in Basel',
  '/images/zurich-25-hi.jpg': 'Dining area with a green pendant lamp in Zürich',
  '/images/zurich-35-hi.jpg': 'Living room with a corner sofa in Zürich',
  '/images/basel-hero-hi.jpg': 'Living room with a blue sofa and a yellow ottoman in Basel',
  '/images/featured-basel-25.jpg': 'Living room with a blue sofa and a yellow ottoman in Basel',
  '/images/hero-home.jpg': 'Guest with a phone in a WOW Living apartment',
  '/images/hero-concept.jpg': 'Guest by the window in an apartment',
  '/images/home-basel-25.jpg': 'Kitchen and living room with a blue sofa in Basel',
  '/images/team-banner.jpg': 'The WOW Living team on the stairs',
}

const captionEn: Record<string, string> = {
  Konzept: 'Concept',
  Basel: 'Basel',
  'Über uns': 'About us',
}

export function VersionThree() {
  const [lang, setLang] = useState<Lang>('en')
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState<string>('titel')
  const en = lang === 'en'
  const { language, setLanguage } = useLocale()
  const restoreLanguage = useRef(language)

  useEffect(() => {
    setLanguage(en ? 'EN' : 'DE')
    document.documentElement.lang = en ? 'en' : 'de'
  }, [en, setLanguage])

  useEffect(() => {
    const previous = restoreLanguage.current
    return () => setLanguage(previous)
  }, [setLanguage])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const nodes = chapters
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null)
    if (nodes.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setCurrent(visible.target.id)
      },
      { rootMargin: '-12% 0px -58% 0px', threshold: [0, 0.25, 0.6] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#inhalt">
        {en ? 'Skip to content' : 'Zum Inhalt'}
      </a>

      <div className={styles.shell}>
        <aside className={styles.side}>
          <div className={styles.spine} aria-hidden="true">
            <span className={styles.spineWord}>WOW Living</span>
          </div>

          <div className={styles.rail}>
            <div className={styles.railTop}>
              <div className={styles.railBrand}>
                <Link href="/version-three" className={styles.logoLink} aria-label="WOW Living">
                  <img src="/images/wow-logo.png" alt="" className={styles.logo} />
                </Link>
                <button type="button" className={styles.menuOpen} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
                  {en ? 'Menu' : 'Menü'}
                </button>
              </div>
              <div className={styles.railTools}>
                <div className={styles.lang} role="group" aria-label={en ? 'Language' : 'Sprache'}>
                  <button type="button" aria-pressed={lang === 'de'} onClick={() => setLang('de')}>
                    DE
                  </button>
                  <span className={styles.langSep} aria-hidden="true">
                    |
                  </span>
                  <button type="button" aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
                    EN
                  </button>
                </div>
                <Link className={styles.quiet} href="/serviced-apartments/basel/apartments">
                  {en ? 'Search' : 'Suchen'}
                </Link>
              </div>
            </div>

            <div className={styles.railScroll}>
              <div className={styles.issue}>
                <p className={styles.issueName}>{en ? 'Serviced apartments' : 'Serviced Apartments'}</p>
              </div>

              <p id="ausgabe-label" className={styles.railLabel}>
                {en ? 'In this issue' : 'In dieser Ausgabe'}
              </p>
              <nav className={styles.contentsNav} aria-labelledby="ausgabe-label">
                {chapters.map((id, index) => (
                  <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
                    <span className={styles.plate}>{String(index + 1).padStart(2, '0')}</span>
                    {chapterLabel[lang][id]}
                  </a>
                ))}
              </nav>

              <p id="staedte-label" className={styles.railLabel}>
                {en ? 'Cities' : 'Städte'}
              </p>
              <nav className={styles.cityNav} aria-labelledby="staedte-label">
                {cities.map((city) => (
                  <Link key={city} href={cityPath(city)}>
                    {city}
                  </Link>
                ))}
              </nav>
            </div>

            <div className={styles.railFoot}>
              <p className={styles.railPhoneLabel}>{en ? 'Call' : 'Anrufen'}</p>
              <a className={styles.railPhone} href={phoneHref}>
                {phoneDisplay}
              </a>
            </div>
          </div>

          <nav className={styles.mobileCities} aria-label={en ? 'Cities' : 'Städte'}>
            {cities.map((city) => (
              <Link key={city} href={cityPath(city)}>
                {city}
              </Link>
            ))}
          </nav>
        </aside>

        <main id="inhalt" className={styles.spread}>
          <section className={styles.sheet} id="titel">
            <div className={styles.mast}>
              <span className={styles.mastFolio}>
                <span className={styles.numPlate}>01</span>
                WOW Living
              </span>
              <span>{en ? 'Switzerland' : 'Schweiz'}</span>
              <span>2026</span>
            </div>
            <div className={styles.coverGrid}>
              <div className={styles.coverCopy}>
                <p className={styles.chip}>{en ? '30 days’ notice' : 'Kündigung in 30 Tagen'}</p>
                <h1>
                  {en
                    ? 'For people who stay too long to live in a hotel, and not long enough for a permanent home.'
                    : 'Für Menschen, die zu lange bleiben, um in einem Hotel zu leben, und nicht lange genug für eine permanente Wohnung.'}
                </h1>
                <p className={styles.dek}>
                  {en
                    ? 'Furnished, utilities included, Wi‑Fi and TV. Notice is 30 days.'
                    : 'Möbliert, Nebenkosten inklusive, WLAN und TV. Die Kündigungsfrist beträgt 30 Tage.'}
                </p>
                <div className={styles.coverActions}>
                  <Link className={styles.solid} href="/serviced-apartments/basel/apartments">
                    {en ? 'Search' : 'Suchen'}
                  </Link>
                  <a className={styles.coverPhone} href={phoneHref}>
                    {phoneDisplay}
                  </a>
                </div>
              </div>
              <figure className={styles.coverFigure}>
                <Link href="/serviced-apartments/basel">
                  <span className={`${styles.shot} ${styles.coverShot}`}>
                    <Image
                      src="/images/basel-hero-hi.jpg"
                      alt={en ? altEn['/images/basel-hero-hi.jpg'] : 'Wohnzimmer mit blauem Sofa und gelbem Hocker in Basel'}
                      fill
                      priority
                      sizes="(max-width: 1080px) 100vw, 40vw"
                      className={styles.photo}
                    />
                  </span>
                  <span className={styles.caption}>{en ? 'Basel · Living room' : 'Basel · Wohnzimmer'}</span>
                </Link>
              </figure>
            </div>
          </section>

          <section className={styles.band} id="orte" aria-labelledby="orte-title">
            <p className={styles.chapter} id="orte-title">
              <span className={styles.numPlate}>02</span>
              {en ? 'Cities' : 'Städte'}
            </p>
            <ol className={styles.places}>
              {cities.map((city) => (
                <li key={city}>
                  <Link href={cityPath(city)}>{city}</Link>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.sheet} id="wohnungen" aria-labelledby="wohnungen-title">
            <div className={styles.sheetHead}>
              <h2 id="wohnungen-title">
                <span className={styles.numPlate}>03</span>
                {en ? 'Homes' : 'Wohnungen'}
              </h2>
              <Link className={styles.lineLink} href="/serviced-apartments/basel/apartments">
                {en ? 'List in Basel' : 'Liste in Basel'}
              </Link>
            </div>
            <Link href={lead.href} className={styles.lead}>
              <span className={`${styles.shot} ${styles.leadShot}`}>
                <Image src={lead.image} alt={en ? altEn[lead.image] : lead.alt} fill sizes="(max-width: 800px) 100vw, 38vw" className={styles.photo} style={{ objectPosition: lead.position }} />
              </span>
              <span className={styles.leadCopy}>
                <span className={styles.placeLabel}>{lead.place}</span>
                <span className={styles.leadName}>{lead.name}</span>
                <span className={styles.spec}>{en ? lead.spec : lead.specDe}</span>
                <span className={styles.price}>{lead.price}</span>
                <span className={styles.lineLink}>{en ? 'View' : 'Ansehen'}</span>
              </span>
            </Link>
            <div className={styles.pair}>
              {supporting.map((home) => (
                <Link key={`${home.place}-${home.name}`} href={home.href} className={styles.story}>
                  <span className={`${styles.shot} ${styles.storyShot}`}>
                    <Image src={home.image} alt={en ? altEn[home.image] : home.alt} fill sizes="(max-width: 800px) 100vw, 28vw" className={styles.photo} style={{ objectPosition: home.position }} />
                  </span>
                  <span className={styles.placeLabel}>{home.place}</span>
                  <span className={styles.storyName}>{en ? home.name : home.nameDe}</span>
                  <span className={styles.spec}>{en ? home.spec : 'Serviced Apartment'}</span>
                  <span className={styles.price}>{en ? home.price : home.priceDe}</span>
                  <span className={styles.lineLink}>{en ? 'View' : 'Ansehen'}</span>
                </Link>
              ))}
            </div>
            <p className={styles.note}>
              {en ? 'More apartments in ' : 'Weitere Apartments in '}
              {laterCities.map((city, index) => (
                <span key={city}>
                  <Link href={cityPath(city)}>{city}</Link>
                  {index < laterCities.length - 2 ? ', ' : index === laterCities.length - 2 ? (en ? ' and ' : ' und ') : '.'}
                </span>
              ))}
            </p>
          </section>

          <section className={styles.band} id="konzept" aria-labelledby="konzept-title">
            <div className={styles.essay}>
              <div>
                <p className={styles.chapter}>
                  <span className={styles.numPlate}>04</span>
                  {en ? 'Concept' : 'Konzept'}
                </p>
                <h2 id="konzept-title">
                  {en
                    ? 'Cleaning every second week. Check-in around the clock. A lease you can end with 30 days’ notice.'
                    : 'Zweiwöchentliche Reinigung. Check-in rund um die Uhr. Ein Mietvertrag, der sich nach 30 Tagen lösen lässt.'}
                </h2>
                <Link className={styles.primary} href="/concept">
                  {en ? 'Concept' : 'Konzept'}
                </Link>
              </div>
              <figure className={styles.essayFigure}>
                <Link href="/concept">
                  <span className={`${styles.shot} ${styles.essayShot}`}>
                    <Image
                      src="/images/hero-home.jpg"
                      alt={en ? altEn['/images/hero-home.jpg'] : 'Gast mit Smartphone in einem WOW Living Apartment'}
                      fill
                      sizes="(max-width: 800px) 100vw, 30vw"
                      className={styles.photo}
                      style={{ objectPosition: 'center 28%' }}
                    />
                  </span>
                  <span className={styles.caption}>{en ? 'In the apartment' : 'Im Apartment'}</span>
                </Link>
              </figure>
            </div>
          </section>

          <section className={styles.band} id="einblicke" aria-label={en ? 'Inside' : 'Einblicke'}>
            <p className={styles.chapter}>
              <span className={styles.numPlate}>05</span>
              {en ? 'Inside' : 'Einblicke'}
            </p>
            <div className={styles.frames}>
              {frames.map((frame) => (
                <Link key={frame.href} href={frame.href} className={styles.frame}>
                  <figure>
                    <span className={`${styles.shot} ${styles.frameShot}`}>
                      <Image
                        src={frame.image}
                        alt={en ? altEn[frame.image] : frame.alt}
                        fill
                        sizes="(max-width: 800px) 100vw, 24vw"
                        className={styles.photo}
                        style={{ objectPosition: frame.position }}
                      />
                    </span>
                    <figcaption>{en ? captionEn[frame.caption] : frame.caption}</figcaption>
                  </figure>
                </Link>
              ))}
            </div>
          </section>

          <section className={styles.sheet} id="preis" aria-labelledby="preis-title">
            <div className={styles.serviceTop}>
              <h2 id="preis-title">
                <span className={styles.numPlate}>06</span>
                {en ? 'Included' : 'Im Preis'}
              </h2>
              <p>
                {en
                  ? 'What comes with every apartment, with no extras and no small print.'
                  : 'Was in jedem Apartment dabei ist, ohne Aufpreis und ohne Kleingedrucktes.'}
              </p>
            </div>
            <div>
              {services.map((service) => {
                const english = serviceEn[service.label]
                return (
                  <article key={service.label} className={styles.service}>
                    <span className={styles.serviceMark}>
                      <ServiceMark label={service.label} />
                    </span>
                    <h3>{en && english ? english.label : service.label}</h3>
                    <p>{en && english ? english.description : service.description}</p>
                  </article>
                )
              })}
            </div>
          </section>

          <footer className={`${styles.sheet} ${styles.colophon}`}>
            <div className={styles.footerTop}>
              <div>
                <a className={styles.phone} href={phoneHref}>
                  {phoneDisplay}
                </a>
                <a className={styles.mail} href="mailto:mail@wowliving.ch">
                  mail@wowliving.ch
                </a>
              </div>
              <div className={styles.footerLinks}>
                {footerGroups.map((group) => (
                  <div className={styles.footerCol} key={group[0][0]}>
                    {group.map(([label, href]) => (
                      <Link key={label} href={href}>
                        {en ? (navEn[label] ?? label) : label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.legal}>
              <p>
                © 2026 wow living AG · <Link href="/impressum">{en ? 'Legal notice' : 'Impressum'}</Link> · <Link href="/agb">{en ? 'Terms' : 'AGB'}</Link>
              </p>
              <div className={styles.social}>
                {social.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <SocialIcon type={item.type} />
                  </a>
                ))}
              </div>
            </div>
          </footer>
        </main>
      </div>

      {open && (
        <nav className={styles.menu} id="site-menu" aria-label={en ? 'Menu' : 'Menü'}>
          <div className={styles.menuSpine} aria-hidden="true">
            {en ? 'Menu' : 'Menü'}
          </div>
          <div className={styles.menuBody}>
            <div className={styles.menuTop}>
              <div className={styles.menuActions}>
                <Link href="/serviced-apartments/basel/apartments" onClick={() => setOpen(false)}>
                  {en ? 'Search' : 'Suchen'}
                </Link>
                <button type="button" onClick={() => setOpen(false)}>
                  {en ? 'Close' : 'Schliessen'}
                </button>
              </div>
            </div>
            <div className={styles.menuMain}>
              <div className={styles.menuCols}>
                <div className={styles.menuCol}>
                  <p className={styles.menuLabel}>{en ? 'House' : 'Haus'}</p>
                  {menuPrimary.map(([label, href]) => (
                    <Link key={label} href={href} className={styles.menuLink} onClick={() => setOpen(false)}>
                      {en ? (navEn[label] ?? label) : label}
                    </Link>
                  ))}
                </div>
                <div className={styles.menuCol}>
                  <p className={styles.menuLabel}>{en ? 'Living' : 'Wohnen'}</p>
                  {menuSecondary.map(([label, href]) => (
                    <Link key={label} href={href} className={styles.menuLink} onClick={() => setOpen(false)}>
                      {en ? (navEn[label] ?? label) : label}
                    </Link>
                  ))}
                </div>
                <div className={styles.menuCol}>
                  <p className={styles.menuLabel}>{en ? 'Cities' : 'Städte'}</p>
                  {cities.map((city) => (
                    <Link key={city} href={cityPath(city)} className={styles.menuLink} onClick={() => setOpen(false)}>
                      {city}
                    </Link>
                  ))}
                  <p className={styles.menuLabel}>{en ? 'Contact' : 'Kontakt'}</p>
                  <a className={styles.menuLink} href={phoneHref}>
                    {phoneDisplay}
                  </a>
                </div>
              </div>
              <figure className={styles.menuPhoto}>
                <span className={`${styles.shot} ${styles.menuShot}`}>
                  <Image
                    src="/images/team-banner.jpg"
                    alt={en ? altEn['/images/team-banner.jpg'] : 'Das Team von WOW Living im Treppenhaus'}
                    fill
                    sizes="32vw"
                    className={styles.photo}
                    style={{ objectPosition: 'center 35%' }}
                  />
                </span>
                <figcaption>{en ? 'The team' : 'Das Team'}</figcaption>
              </figure>
            </div>
          </div>
        </nav>
      )}
    </div>
  )
}
