'use client'

import Image from 'next/image'
import { useEffect, useState, type FormEvent } from 'react'
import { inquiryCopy, inquiryLocations, inquiryProperties } from '@/lib/inquiry'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

const captchaAnswer = 5

function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60.44 60.44" aria-hidden="true">
      <path
        fill="#9b5a74"
        d="M58.245 2.901 45.968.072a2.851 2.851 0 0 0-3.246 1.641l-5.666 13.221a2.826 2.826 0 0 0 .815 3.305l7.154 5.855a43.749 43.749 0 0 1-20.919 20.918l-5.855-7.153a2.83 2.83 0 0 0-3.305-.815L1.725 42.71a2.867 2.867 0 0 0-1.653 3.258l2.829 12.277a2.832 2.832 0 0 0 2.762 2.2A54.767 54.767 0 0 0 60.441 5.668a2.83 2.83 0 0 0-2.196-2.767Z"
      />
    </svg>
  )
}

export function InquiryPage({
  initialLocation = '',
  initialProperty = '',
}: {
  initialLocation?: string
  initialProperty?: string
}) {
  const { language } = useLocale()
  const [indefinite, setIndefinite] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const copy = inquiryCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'

  useEffect(() => {
    const syncPhoneTab = () => {
      const hero = document.querySelector('.inquiry-hero')
      const header = document.querySelector('header')
      if (!hero || !header) return
      const passed = hero.getBoundingClientRect().bottom < header.getBoundingClientRect().bottom + 24
      document.body.classList.toggle('inquiry-hero-passed', passed)
    }
    syncPhoneTab()
    window.addEventListener('scroll', syncPhoneTab, { passive: true })
    window.addEventListener('resize', syncPhoneTab)
    return () => {
      window.removeEventListener('scroll', syncPhoneTab)
      window.removeEventListener('resize', syncPhoneTab)
      document.body.classList.remove('inquiry-hero-passed')
    }
  }, [])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Record<string, string> = {}
    const required = ['name', 'email', 'phone', 'location', 'checkIn']
    if (!indefinite) required.push('checkOut')
    for (const field of required) {
      if (!String(data.get(field) ?? '').trim()) next[field] = copy.required
    }
    const email = String(data.get('email') ?? '').trim()
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = copy.emailInvalid
    const answer = String(data.get('captcha') ?? '').trim()
    if (answer !== String(captchaAnswer)) next.captcha = answer ? copy.captchaInvalid : copy.required
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <>
      <main className="wow-container home-main inquiry-page">
        <section className="inquiry-hero">
          <div className="inquiry-photo">
            <Image className="inquiry-photo-img" src="/images/inquiry-hero.jpg" alt="" fill priority sizes="(max-width: 800px) 92vw, 1380px" />
            <a className="inquiry-callout" href="tel:+41415523333">
              <span>
                <strong>{copy.callTitle}</strong>
                <span>
                  {copy.callText.replace(/\s*\+41 41 552 33 33$/, '')}{' '}
                  <span className="phone-nowrap">+41 41 552 33 33</span>
                </span>
              </span>
              <PhoneIcon />
            </a>
          </div>
        </section>

        <h1 className="inquiry-title">{copy.title} <span>{copy.titleAccent}</span></h1>
        <section className="inquiry-copy" aria-label={copy.title}>
          {sent ? (
            <div className="inquiry-success" role="status">
              <h2>{copy.successTitle}</h2>
              <p>{copy.successText}</p>
            </div>
          ) : (
            <form className="inquiry-form" key={`${initialLocation}-${initialProperty}`} noValidate onSubmit={onSubmit}>
              <div className="inquiry-row">
                <Field label={copy.company} name="company" />
                <Field label={copy.name} name="name" autoComplete="name" error={errors.name} />
              </div>
              <div className="inquiry-row">
                <Field label={copy.email} name="email" type="email" autoComplete="email" error={errors.email} />
                <Field label={copy.phoneField} name="phone" type="tel" autoComplete="tel" error={errors.phone} />
              </div>
              <div className="inquiry-row inquiry-row--3">
                <Field label={copy.adult} name="adults" type="number" defaultValue="1" />
                <Field label={copy.children} name="children" type="number" />
                <Field label={copy.pets} name="pets" type="number" />
              </div>
              <div className="inquiry-row">
                <div className={`inquiry-field${errors.location ? ' is-invalid' : ''}`}>
                  <label htmlFor="location">{copy.location}</label>
                  <select id="location" name="location" defaultValue={initialLocation} aria-invalid={errors.location ? true : undefined}>
                    <option value="">{copy.pleaseSelect}</option>
                    {inquiryLocations.map((location) => (
                      <option key={location.value} value={location.value}>{language === 'EN' ? location.en : location.de}</option>
                    ))}
                  </select>
                  {errors.location && <p className="inquiry-error">{errors.location}</p>}
                </div>
                <div className="inquiry-field">
                  <label htmlFor="property">{copy.property}</label>
                  <select id="property" name="property" defaultValue={initialProperty}>
                    <option value="">{copy.pleaseSelect}</option>
                    {inquiryProperties.map((property) => (
                      <option key={property} value={property}>{property}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="inquiry-row">
                <Field label={copy.checkIn} name="checkIn" type="date" error={errors.checkIn} />
                <Field label={copy.checkOut} name="checkOut" type="date" error={errors.checkOut} hidden={indefinite} />
              </div>
              <label className="inquiry-tenure">
                <input type="checkbox" name="indefinite" checked={indefinite} onChange={(event) => setIndefinite(event.target.checked)} />
                <span className="inquiry-radio" aria-hidden="true" />
                <span>
                  <strong>{copy.indefinite}</strong>
                  <span>{copy.indefiniteHint}</span>
                </span>
              </label>
              <div className="inquiry-field">
                <label htmlFor="comment">{copy.comment}</label>
                <textarea id="comment" name="comment" rows={2} />
              </div>
              <div className={`inquiry-security${errors.captcha ? ' is-invalid' : ''}`}>
                <label htmlFor="captcha">
                  <strong>{copy.security}</strong>
                  {copy.securityPrompt}
                </label>
                <input id="captcha" name="captcha" inputMode="numeric" aria-invalid={errors.captcha ? true : undefined} />
                {errors.captcha && <p className="inquiry-error">{errors.captcha}</p>}
              </div>
              <div className="inquiry-submit">
                <button type="submit">{copy.submit}</button>
              </div>
            </form>
          )}
        </section>
        <WowFooter copy={locale} onLanguageChange={() => setErrors({})} />
      </main>
    </>
  )
}

function Field({
  label,
  name,
  type = 'text',
  autoComplete,
  defaultValue,
  error,
  hidden,
}: {
  label: string
  name: string
  type?: string
  autoComplete?: string
  defaultValue?: string
  error?: string
  hidden?: boolean
}) {
  const emptyDate = type === 'date'
  return (
    <div className={`inquiry-field${error ? ' is-invalid' : ''}`} hidden={hidden || undefined}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={hidden ? undefined : name}
        type={type}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        min={type === 'number' ? 0 : undefined}
        data-empty={emptyDate ? '' : undefined}
        aria-invalid={error ? true : undefined}
        onInput={emptyDate ? (event) => {
          const input = event.currentTarget
          if (input.value) input.removeAttribute('data-empty')
          else input.setAttribute('data-empty', '')
        } : undefined}
      />
      {error && <p className="inquiry-error">{error}</p>}
    </div>
  )
}
