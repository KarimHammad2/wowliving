'use client'

import Link from 'next/link'
import { useLocale } from './locale-provider'
import { menuPrimary, menuSecondary } from '@/lib/site'

export function SocialIcon({ type }: { type: 'in' | 'mail' | 'youtube' | 'spotify' }) {
  if (type === 'in') {
    return (
      <svg className="social-icon social-icon--in" viewBox="0 0 31.5 31.499" aria-hidden="true">
        <path fill="currentColor" d="M7.051 31.499H.52v-21.03h6.531Zm-3.269-23.9a3.8 3.8 0 1 1 3.782-3.817 3.814 3.814 0 0 1-3.782 3.817Zm27.711 23.9h-6.517V21.262c0-2.44-.049-5.569-3.4-5.569-3.4 0-3.916 2.651-3.916 5.393v10.413h-6.518v-21.03h6.263v2.869h.095a6.862 6.862 0 0 1 6.179-3.4c6.609 0 7.824 4.352 7.824 10.005v11.556Z" />
      </svg>
    )
  }
  if (type === 'mail') {
    return (
      <svg className="social-icon social-icon--mail" viewBox="0 0 37.332 25.2" aria-hidden="true">
        <path fill="currentColor" d="M0 22.968V2.232q0-.036.108-.684l12.2 10.44-12.164 11.7a3.051 3.051 0 0 1-.144-.72ZM1.62.108A1.551 1.551 0 0 1 2.228 0H35.1a2.039 2.039 0 0 1 .648.108l-12.24 10.476-1.62 1.3-3.2 2.628-3.2-2.628-1.62-1.3Zm.036 24.984L13.928 13.32l4.752 3.852 4.752-3.852 12.28 11.772a1.729 1.729 0 0 1-.612.108H2.228a1.631 1.631 0 0 1-.576-.108Zm23.4-13.1L37.228 1.548a2.149 2.149 0 0 1 .1.684v20.736a2.759 2.759 0 0 1-.108.72Z" />
      </svg>
    )
  }
  if (type === 'youtube') {
    return (
      <svg className="social-icon social-icon--youtube" viewBox="0 0 38.4 27" aria-hidden="true">
        <path fill="currentColor" transform="translate(-1.05 -4.5)" d="M38.648,8.725a4.825,4.825,0,0,0-3.395-3.417c-2.995-.808-15-.808-15-.808s-12.008,0-15,.808A4.825,4.825,0,0,0,1.852,8.725c-.8,3.014-.8,9.3-.8,9.3s0,6.289.8,9.3a4.753,4.753,0,0,0,3.395,3.362c2.995.808,15,.808,15,.808s12.008,0,15-.808a4.753,4.753,0,0,0,3.395-3.362c.8-3.014.8-9.3.8-9.3s0-6.289-.8-9.3ZM16.323,23.737V12.318l10.036,5.71L16.323,23.737Z" />
      </svg>
    )
  }
  return (
    <svg className="social-icon social-icon--spotify" viewBox="0 0 34.875 34.875" aria-hidden="true">
      <path fill="currentColor" d="M17.438.563A17.438 17.438 0 1 0 34.875 18 17.444 17.444 0 0 0 17.438.563Zm7.08 25.657a1.342 1.342 0 0 1-.752-.253c-4.388-2.644-9.492-2.756-14.534-1.723a4.54 4.54 0 0 1-.837.183 1.1 1.1 0 0 1-1.111-1.111 1.114 1.114 0 0 1 .956-1.181C14 20.862 19.884 20.974 24.9 23.977a1.189 1.189 0 0 1 .682 1.16 1.062 1.062 0 0 1-1.069 1.083Zm1.891-4.612a1.736 1.736 0 0 1-.865-.3A22.786 22.786 0 0 0 8.768 19.245a2.9 2.9 0 0 1-.837.183 1.365 1.365 0 0 1-1.364-1.364 1.383 1.383 0 0 1 1.09-1.455 23.65 23.65 0 0 1 6.877-.956 24.613 24.613 0 0 1 12.445 3.2 1.466 1.466 0 0 1 .795 1.385 1.362 1.362 0 0 1-1.364 1.371Zm2.18-5.358a1.617 1.617 0 0 1-.907-.274c-5.006-2.988-13.957-3.705-19.751-2.088a3.34 3.34 0 0 1-.907.183A1.623 1.623 0 0 1 5.386 12.41a1.661 1.661 0 0 1 1.223-1.68 29.469 29.469 0 0 1 8.262-1.069c5.133 0 10.512 1.069 14.442 3.361a1.651 1.651 0 0 1 .907 1.589 1.629 1.629 0 0 1-1.631 1.638Z" />
    </svg>
  )
}

const menuPrimaryEn = [
  ['About Us', '/about'],
  ['concept', '/concept'],
  ['Partner up', '/partner'],
  ['philosophy', '/philosophy'],
  ['contact', '/contact'],
] as const

const menuSecondaryEn = [
  ['Serviced Apartments', '/serviced-apartments'],
  ['Business Apartments', '/business-apartment'],
  ['Sublet', '/untermiete'],
] as const

export function HamburgerMenu({ open }: { open: boolean }) {
  const { language, setLanguage } = useLocale()
  const english = language === 'EN'
  const primary = english ? menuPrimaryEn : menuPrimary
  const secondary = english ? menuSecondaryEn : menuSecondary
  if (!open) return null
  return (
    <nav className="floating-menu" aria-label={english ? 'More navigation' : 'Weitere Navigation'}>
      <div className="menu-top">
        <div className="language-switch" role="group" aria-label={english ? 'Choose language' : 'Sprache wählen'}>
          {(['DE', 'EN'] as const).map((item, index) => (
            <span key={item} className="language-option">
              {index > 0 && <span aria-hidden="true">|</span>}
              <button type="button" className={language === item ? 'active' : ''} aria-pressed={language === item} onClick={() => setLanguage(item)}>
                {item}
              </button>
            </span>
          ))}
        </div>
      </div>
      <div className="menu-links menu-links--strong">
        {primary.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
      </div>
      <div className="menu-divider" />
      <div className="menu-links">
        {secondary.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
      </div>
      <div className="social-links">
        <a href="https://www.linkedin.com/" aria-label="LinkedIn"><SocialIcon type="in" /></a>
        <a href="/contact" aria-label="E-Mail"><SocialIcon type="mail" /></a>
        <a href="https://www.youtube.com/" aria-label="YouTube"><SocialIcon type="youtube" /></a>
        <a href="https://open.spotify.com/" aria-label="Spotify"><SocialIcon type="spotify" /></a>
      </div>
    </nav>
  )
}
