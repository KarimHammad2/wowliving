'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { SocialIcon } from '@/components/hamburger-menu'
import {
  cities,
  cityPath,
  featuredApartments,
  footerGroups,
  menuPrimary,
  menuSecondary,
  phoneDisplay,
  phoneHref,
} from '@/lib/site'
import styles from './version-two.module.css'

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

const perks = [
  { label: 'Bi-weekly cleaning', icon: 'clean' },
  { label: 'Utilities included', icon: 'utilities' },
  { label: 'Fully furnished', icon: 'furnished' },
  { label: '24/7 self check-in', icon: 'checkin' },
  { label: 'WOW digital guide', icon: 'guide' },
  { label: 'Sonos in every home', icon: 'sonos' },
  { label: '30-day notice', icon: 'calendar' },
  { label: 'Wi‑Fi & TV', icon: 'wifi' },
] as const

const socialLinks = [
  { type: 'in' as const, href: 'https://www.linkedin.com/company/wow-living-ag/', label: 'LinkedIn' },
  { type: 'mail' as const, href: 'mailto:mail@wowliving.ch', label: 'Email' },
  { type: 'youtube' as const, href: 'https://www.youtube.com/channel/UCUTrYP3RVQCM-b74wGOaVVA', label: 'YouTube' },
  { type: 'spotify' as const, href: 'https://open.spotify.com/user/31smpi6muwirpdupdls2sazm3jdm', label: 'Spotify' },
]

const footerCols = [
  ['About', footerGroups[0]],
  ['Stay', footerGroups[1]],
  ['Read', footerGroups[2]],
] as const

const homes = featuredApartments.filter((apt) => apt.city !== 'Schwyz')

const staySteps = [
  {
    title: 'Tell us the city',
    text: 'Basel, Zürich, Luzern, Zug, Schwyz or Solothurn, and roughly how long you need the home.',
  },
  {
    title: 'We walk you through it',
    text: 'You get the photos, the address, and what is already in the rent. We confirm what is free.',
  },
  {
    title: 'Move in when you land',
    text: 'The apartment is furnished, with self check-in. When you are ready to leave, notice is 30 days.',
  },
] as const

const priceFor = (city: string) => (city === 'Basel' ? "CHF 2'500–3'000 / month" : 'Price on request')

const roomsEn = (rooms: string) => rooms.replace(' Zimmer Serviced Apartments', ' rooms')

export function VersionTwo() {
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const prev = document.documentElement.lang
    document.documentElement.lang = 'en'
    return () => {
      document.documentElement.lang = prev
    }
  }, [])

  useEffect(() => {
    if (!menu) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [menu])

  return (
    <div className={styles.page}>
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="v2-logo-yellow" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 0.98039 0 0 0 0 0.94118 0 0 0 0 0.52157 0 0 0 1 0" />
        </filter>
      </svg>
      <a className={styles.skip} href="#content">
        Skip to content
      </a>

      <header className={styles.bar}>
        <div className={styles.barShell}>
          <Link href="/version-two" className={styles.brand} aria-label="WOW Living">
            <img src="/images/wow-logo.png" alt="" width={72} height={40} />
          </Link>
          <nav className={styles.barNav} aria-label="Primary">
            {menuPrimary.slice(0, 3).map(([label, href]) => (
              <Link key={label} href={href}>
                {navEn[label] ?? label}
              </Link>
            ))}
            <Link href="/serviced-apartments/basel/apartments">Apartments</Link>
            {menuPrimary.slice(3).map(([label, href]) => (
              <Link key={label} href={href}>
                {navEn[label] ?? label}
              </Link>
            ))}
          </nav>
          <div className={styles.barEnd}>
            <a href={phoneHref} className={styles.barPhone}>
              {phoneDisplay}
            </a>
            <Link href="/serviced-apartments/basel/apartments" className={styles.barYellow}>
              Find home
            </Link>
            <button type="button" className={styles.barMenu} aria-expanded={menu} onClick={() => setMenu(true)}>
              Menu
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div
          className={styles.menuLayer}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onClick={(e) => e.target === e.currentTarget && setMenu(false)}
        >
          <nav className={styles.menuPanel}>
            <button type="button" onClick={() => setMenu(false)}>
              Close
            </button>
            {menuPrimary.map(([label, href]) => (
              <Link key={label} href={href} onClick={() => setMenu(false)}>
                {navEn[label] ?? label}
              </Link>
            ))}
            <p className={styles.menuSmall}>Apartments</p>
            {menuSecondary.map(([label, href]) => (
              <Link key={label} href={href} onClick={() => setMenu(false)}>
                {navEn[label] ?? label}
              </Link>
            ))}
            <Link href="/serviced-apartments/basel/apartments" className={styles.barYellow} onClick={() => setMenu(false)}>
              Find an apartment
            </Link>
          </nav>
        </div>
      )}

      <main id="content">
        <section className={styles.heroBlock} aria-labelledby="intro-title">
          <figure className={`${styles.shot} ${styles.shotHero}`}>
            <Image
              src="/images/hero-home.jpg"
              alt="Guest with phone in a WOW Living apartment"
              fill
              priority
              sizes="(max-width: 1340px) 100vw, 1320px"
              className={styles.img}
              style={{ objectPosition: 'center 36%' }}
            />
          </figure>
          <div className={styles.heroTop}>
            <div>
              <p className={styles.issue}>Six cities in Switzerland</p>
              <h1 id="intro-title">Looking for a serviced apartment?</h1>
              <p className={styles.introLead}>
                A furnished home with utilities, Wi‑Fi and 30 days’ notice. Longer than a hotel, and not a permanent
                lease.
              </p>
            </div>
            <div className={styles.introActions}>
              <Link href="/serviced-apartments/basel/apartments" className={styles.barYellow}>
                Find an apartment
              </Link>
              <Link href="/concept" className={styles.introLink}>
                Read the concept
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.cities} aria-labelledby="cities-title">
          <header className={styles.sectionHead}>
            <h2 id="cities-title">Where we have homes</h2>
            <p>Choose a city to open apartments, photos and contact details for that location.</p>
          </header>
          <nav className={styles.cityRow} aria-label="Cities">
            {cities.map((city) => (
              <Link key={city} href={cityPath(city)} className={styles.cityChip}>
                {city}
              </Link>
            ))}
          </nav>
        </section>

        <section className={styles.apartments} aria-labelledby="apt-title">
          <header className={styles.sectionHead}>
            <h2 id="apt-title">Inside the homes</h2>
            <p>Selected apartments with honest photos — Basel pricing shown where available.</p>
          </header>
          <div className={styles.aptGrid}>
            {homes.map((apt, i) => {
              const rooms = roomsEn(apt.rooms)
              return (
                <Link
                  key={`${apt.city}-${apt.rooms}`}
                  href={apt.href}
                  className={i === 0 ? styles.aptLead : styles.aptTile}
                >
                  <span className={styles.aptPhoto}>
                    <Image
                      src={apt.image}
                      alt={`${apt.city}, ${rooms}`}
                      fill
                      priority={i === 0}
                      loading={i === 0 ? undefined : 'lazy'}
                      sizes={i === 0 ? '(max-width: 900px) 100vw, 1200px' : '(max-width: 900px) 100vw, 560px'}
                      className={styles.img}
                    />
                  </span>
                  <span className={styles.aptMeta}>
                    <strong>{apt.city}</strong>
                    <span>{rooms}</span>
                    {apt.city === 'Basel' && <span>Rheingasse 25 · 37 m²</span>}
                    <em>{priceFor(apt.city)}</em>
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        <section className={styles.stay} aria-labelledby="stay-title">
          <header className={styles.sectionHead}>
            <h2 id="stay-title">How a stay works</h2>
            <p>Three steps. No application portal, and no surprise fees after you move in.</p>
          </header>
          <ol className={styles.stayList}>
            {staySteps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.concept} aria-labelledby="concept-title">
          <figure className={`${styles.shot} ${styles.shotTall}`}>
            <Image
              src="/images/hero-concept.jpg"
              alt="Guest by the window in a WOW Living apartment"
              fill
              loading="lazy"
              sizes="(max-width: 1340px) 100vw, 1320px"
              className={styles.img}
              style={{ objectPosition: 'center 55%' }}
            />
          </figure>
          <div className={styles.conceptCopy}>
            <h2 id="concept-title">
              For people who stay too long to live in a hotel, and not long enough for a permanent home.
            </h2>
            <Link href="/concept" className={styles.introLink}>
              The WOW Living concept →
            </Link>
          </div>
        </section>

        <section className={styles.perks} aria-labelledby="perks-title">
          <header className={styles.perksHead}>
            <h2 id="perks-title">Included in every stay</h2>
            <p>Everything below is part of your monthly rent — no hidden add-ons.</p>
          </header>
          <ul className={styles.perkGrid}>
            {perks.map((item) => (
              <li key={item.label}>
                <span className={styles.perkIcon} aria-hidden="true">
                  <PerkIcon name={item.icon} />
                </span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.closer} aria-labelledby="closer-title">
          <h2 id="closer-title">Let’s find your apartment.</h2>
          <p>Call us or send a message — we’ll tell you what’s available and walk you through the home.</p>
          <div className={styles.closerBtns}>
            <Link href="/serviced-apartments/basel/apartments" className={styles.barYellow}>
              Browse Basel
            </Link>
            <Link href="/contact" className={styles.closerGhost}>
              Contact
            </Link>
          </div>
          <a href={phoneHref} className={styles.closerPhone}>
            {phoneDisplay}
          </a>
          <a href="mailto:mail@wowliving.ch" className={styles.closerMail}>
            mail@wowliving.ch
          </a>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <div className={styles.footerLogoBlock}>
            <img src="/images/wow-logo.png" alt="WOW Living" />
            <p>Furnished serviced apartments across Switzerland.</p>
          </div>
          <div className={styles.socialRow} aria-label="Social media">
            {socialLinks.map((item) => (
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
        <div className={styles.footerCols}>
          {footerCols.map(([title, links]) => (
            <div key={title}>
              <p>{title}</p>
              {links.map(([label, href]) => (
                <Link key={label} href={href}>
                  {navEn[label] ?? label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <p className={styles.footerFine}>
          © 2026 wow living AG · <Link href="/impressum">Legal notice</Link> · <Link href="/agb">Terms</Link>
        </p>
      </footer>
    </div>
  )
}

function PerkIcon({ name }: { name: (typeof perks)[number]['icon'] }) {
  const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 }
  switch (name) {
    case 'clean':
      return (
        <svg {...common}>
          <path d="M4 14h16M7 14V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6M9 18h6" strokeLinecap="round" />
        </svg>
      )
    case 'utilities':
      return (
        <svg {...common}>
          <path d="M13 3L6 14h6l-1 7 7-12h-6l1-6z" strokeLinejoin="round" />
        </svg>
      )
    case 'furnished':
      return (
        <svg {...common}>
          <path d="M4 12h16v5H4zM6 12V8h12v4M9 17v2M15 17v2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'checkin':
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M4 20v-1a5 5 0 0 1 5-5h0a5 5 0 0 1 5 5v1M17 11h4M19 9v4" strokeLinecap="round" />
        </svg>
      )
    case 'guide':
      return (
        <svg {...common}>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h4" strokeLinecap="round" />
        </svg>
      )
    case 'sonos':
      return (
        <svg {...common}>
          <path d="M5 10a7 7 0 0 1 14 0M8 14a4 4 0 0 1 8 0M11 18h2" strokeLinecap="round" />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M8 3v4M16 3v4M4 10h16" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path d="M5 9.5a7 7 0 0 1 14 0M8.5 16h7M12 12v4" strokeLinecap="round" />
        </svg>
      )
  }
}