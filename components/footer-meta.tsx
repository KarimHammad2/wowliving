'use client'

import Link from 'next/link'
import { useLocale, type Language } from './locale-provider'

const copy = {
  DE: {
    notice: 'Impressum',
    terms: 'AGB',
    up: 'Nach oben',
    lang: 'Sprache wählen',
  },
  EN: {
    notice: 'Legal Notice',
    terms: 'Terms and Conditions',
    up: 'Back to top',
    lang: 'Choose language',
  },
} as const

export function FooterMeta({ language: languageProp, onLanguageChange }: { language?: Language; onLanguageChange?: (language: Language) => void }) {
  const { language: contextLanguage, setLanguage } = useLocale()
  const language = languageProp ?? contextLanguage
  const labels = copy[language]
  const choose = (item: Language) => {
    setLanguage(item)
    onLanguageChange?.(item)
  }

  return (
    <div className="footer-meta">
      <div className="footer-meta-top">
        <button
          type="button"
          className="back-to-top"
          aria-label={labels.up}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg viewBox="0 0 60.496 62.082" aria-hidden="true">
            <path fill="currentColor" d="M4.053 35.686.977 32.61a3.312 3.312 0 0 1 0-4.7L27.903.976a3.312 3.312 0 0 1 4.7 0l26.916 26.923a3.312 3.312 0 0 1 0 4.7l-3.076 3.073a3.329 3.329 0 0 1-4.753-.055L35.798 18.934v39.819a3.317 3.317 0 0 1-3.325 3.325h-4.435a3.317 3.317 0 0 1-3.325-3.325V18.934L8.803 35.63a3.305 3.305 0 0 1-4.753.055Z" />
          </svg>
        </button>
      </div>
      <hr className="footer-meta-rule" />
      <div className="footer-meta-bar">
        <p className="footer-meta-copy">
          © 2026 wow living AG{' '}
          <span aria-hidden="true">|</span>{' '}
          <Link href="/impressum">{labels.notice}</Link>{' '}
          <span aria-hidden="true">|</span>{' '}
          <Link href="/serviced-apartments-agb">{labels.terms}</Link>
        </p>
        <div className="footer-meta-lang" role="group" aria-label={labels.lang}>
          {(['DE', 'EN'] as const).map((item, index) => (
            <span className="footer-meta-lang-item" key={item}>
              {index > 0 && <span className="footer-meta-lang-sep" aria-hidden="true">|</span>}
              <button type="button" className={language === item ? 'active' : ''} aria-pressed={language === item} onClick={() => choose(item)}>
                {item}
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
