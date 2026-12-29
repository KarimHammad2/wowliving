'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { HamburgerMenu } from './hamburger-menu'
import { Chevron } from './icons'
import { LocationDropdown, ServicedApartmentsTrigger } from './location-dropdown'
import { useLocale } from './locale-provider'
import { PhoneContactTab } from './phone-contact-tab'

function MenuIcon() {
  return (
    <svg width="36" height="31" viewBox="0 0 36 31" aria-hidden="true">
      <path d="M0 0h36v3H0V0zm0 25h36v3H0v-3zm0-12.3h36v3H0v-3z" fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}

export function WowHeader() {
  const { language } = useLocale()
  const english = language === 'EN'
  const labels = english
    ? { sublet: 'Sublet', locations: 'Locations', inquire: 'Inquire here', talk: "Let's talk", nav: 'Main navigation', home: 'WOW Living home', open: 'Open menu', close: 'Close menu' }
    : { sublet: 'Untermiete', locations: 'Standorte', inquire: 'Hier anfragen', talk: "Let's talk", nav: 'Hauptnavigation', home: 'WOW Living Startseite', open: 'Menü öffnen', close: 'Menü schließen' }
  const pathname = usePathname()
  const [locationsOpen, setLocationsOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const expandedRef = useRef(184)
  const [scrolled, setScrolled] = useState(false)
  const [spacer, setSpacer] = useState(0)
  const highlightServiced = pathname === '/serviced-apartments' || pathname.startsWith('/serviced-apartments/')

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const remember = (height: number) => {
      if (height < 70) return
      expandedRef.current = height
      setSpacer((current) => (current === height ? current : height))
    }
    const publishBar = () => {
      document.documentElement.style.setProperty('--header-bar', `${el.offsetHeight}px`)
    }
    const measure = () => {
      publishBar()
      if (el.classList.contains('is-scrolled')) return
      remember(el.offsetHeight)
    }
    const onResize = () => {
      if (!el.classList.contains('is-scrolled')) {
        measure()
        return
      }
      el.classList.remove('is-scrolled')
      const height = el.offsetHeight
      el.classList.add('is-scrolled')
      remember(height)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', onResize)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    let last = window.scrollY
    let upward = 0
    let downward = 0
    const scrolledRef = { current: window.scrollY > 20 }
    if (scrolledRef.current) setScrolled(true)
    const onScroll = () => {
      const y = window.scrollY
      const delta = y - last
      last = y
      if (delta === 0) return
      if (delta < 0) {
        upward += -delta
        downward = 0
      } else {
        downward += delta
        upward = 0
      }
      if (scrolledRef.current) {
        if (y < 20 || upward >= 80) {
          scrolledRef.current = false
          upward = 0
          setScrolled(false)
        }
        return
      }
      if (y > 20 && downward >= 40) {
        scrolledRef.current = true
        downward = 0
        setScrolled(true)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    setMenuOpen(false)
    setLocationsOpen(false)
    setScrolled(window.scrollY > 20)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const frame = requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>('.floating-menu button, .floating-menu a')?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [menuOpen])

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node
      if (menuRef.current && !menuRef.current.contains(target)) setMenuOpen(false)
      const locationsTarget = target instanceof Element && target.closest('[data-locations]')
      if (!locationsTarget) setLocationsOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setLocationsOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <>
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
      <filter id="wow-logo-yellow" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0 0 0 0 0.98039 0 0 0 0 0.94118 0 0 0 0 0.52157 0 0 0 1 0" />
      </filter>
    </svg>
    <header ref={headerRef} className={`site-header site-header--home${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-main">
        <Link href="/" className="brand-mark" aria-label={labels.home}>
          <Image src="/images/wow-logo.svg" alt="WOW Living" width={96} height={53} priority unoptimized />
        </Link>
        <nav className="primary-nav" aria-label={labels.nav}>
          <Link className="nav-link nav-link--extra" href="/business-apartment">Business Apartments</Link>
          <div className="nav-location-wrap" data-locations="">
            <ServicedApartmentsTrigger active={highlightServiced} />
          </div>
          <Link className="nav-link nav-link--extra" href="/untermiete">{labels.sublet}</Link>
        </nav>
        <div className={`header-actions${menuOpen ? ' is-open' : ''}`} ref={menuRef}>
          <HamburgerMenu open={menuOpen} />
          <button className="hamburger" type="button" aria-label={menuOpen ? labels.close : labels.open} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <MenuIcon />
          </button>
        </div>
        <div className="header-quick">
          <div className="header-quick-anchor" data-locations="">
            <div className="header-quick-links">
              <button className="quick-link" type="button" aria-expanded={locationsOpen} aria-controls="location-menu" onClick={() => setLocationsOpen((open) => !open)}>
                <span className="quick-link-icon"><Chevron size={20} strokeWidth={1.667} /></span>
                {labels.locations}
              </button>
              <Link className="quick-link quick-link--inquire" href="/inquiry">
                <span className="inquire-rest">{labels.inquire}</span>
                <span className="inquire-talk">{labels.talk}</span>
              </Link>
            </div>
            <LocationDropdown copy={english ? 'en' : 'de'} open={locationsOpen} onNavigate={() => setLocationsOpen(false)} />
          </div>
        </div>
      </div>
      <div className="header-phone-row">
        <PhoneContactTab />
      </div>
    </header>
    <div className="home-header-spacer" style={spacer ? { height: spacer } : undefined} aria-hidden="true" />
    </>
  )
}
