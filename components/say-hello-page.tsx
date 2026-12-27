'use client'

import Image from 'next/image'
import { useState, type FormEvent } from 'react'
import { sayHelloCaptchaAnswer, sayHelloCopy } from '@/lib/say-hello'
import { SocialIcon } from './hamburger-menu'
import { useLocale } from './locale-provider'
import { WowFooter } from './wow-footer'

function PinIcon() {
  return (
    <svg viewBox="0 0 50 71.429" aria-hidden="true">
      <path fill="currentColor" d="M25 0A24.982 24.982 0 0 0 0 25c0 18.75 25 46.429 25 46.429S50 43.75 50 25A24.982 24.982 0 0 0 25 0zm0 33.929A8.929 8.929 0 1 1 33.929 25 8.932 8.932 0 0 1 25 33.929z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 50 50" aria-hidden="true">
      <path fill="currentColor" d="M48.184 2.401 38.028.06a2.359 2.359 0 0 0-2.685 1.357l-4.688 10.938a2.338 2.338 0 0 0 .674 2.734l5.918 4.844a36.192 36.192 0 0 1-17.3 17.3l-4.846-5.914a2.341 2.341 0 0 0-2.734-.674l-10.94 4.688a2.372 2.372 0 0 0-1.367 2.7l2.341 10.151a2.343 2.343 0 0 0 2.288 1.817A45.307 45.307 0 0 0 50.001 4.689a2.341 2.341 0 0 0-1.817-2.288z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 50 39.286" aria-hidden="true">
      <path fill="currentColor" d="M45.238 0H4.762A4.776 4.776 0 0 0 0 4.762v29.762a4.776 4.776 0 0 0 4.762 4.762h40.476A4.776 4.776 0 0 0 50 34.524V4.762A4.776 4.776 0 0 0 45.238 0zm-.6 10.119L25 23.214 5.357 10.119V5.357L25 18.457l19.643-13.1z" />
    </svg>
  )
}

export function SayHelloPage() {
  const { language } = useLocale()
  const copy = sayHelloCopy[language]
  const locale = language === 'EN' ? 'en' : 'de'
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Record<string, string> = {}
    if (!String(data.get('lastname') ?? '').trim()) next.lastname = copy.required
    const email = String(data.get('email') ?? '').trim()
    if (!email) next.email = copy.required
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = copy.emailInvalid
    if (!String(data.get('message') ?? '').trim()) next.message = copy.required
    const answer = String(data.get('captcha') ?? '').trim()
    if (answer !== String(sayHelloCaptchaAnswer)) next.captcha = answer ? copy.captchaInvalid : copy.required
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  return (
    <>
      <main className="sayhello-main">
        <div className="sayhello-hero photo-frame">
          <Image src="/images/contact-hero.jpg" alt={copy.heroAlt} fill priority sizes="(max-width: 700px) 92vw, 1580px" />
        </div>

        <h1>
          {copy.title} <span>{copy.titleAccent}</span>
        </h1>

        <div className="sayhello-stage">
          <div className="sayhello-intro">
            <ul className="sayhello-facts">
              <li>
                <PinIcon />
                <span>
                  <strong>{copy.company}</strong>
                  <br />
                  {copy.street}
                  <br />
                  {copy.city}
                </span>
              </li>
              <li>
                <PhoneIcon />
                <a href="tel:+41415523333">{copy.phone}</a>
              </li>
              <li>
                <MailIcon />
                <a href={`mailto:${copy.email}`}>{copy.email}</a>
              </li>
            </ul>
            <div className="sayhello-social">
              <a href="https://www.linkedin.com/company/wow-living-ag/" aria-label="LinkedIn" target="_blank" rel="nofollow noopener">
                <SocialIcon type="in" />
              </a>
              <a href={`mailto:${copy.email}`} aria-label="E-Mail">
                <SocialIcon type="mail" />
              </a>
              <a href="https://www.youtube.com/channel/UCUTrYP3RVQCM-b74wGOaVVA" aria-label="YouTube" target="_blank" rel="nofollow noopener">
                <SocialIcon type="youtube" />
              </a>
              <a href="https://open.spotify.com/user/31smpi6muwirpdupdls2sazm3jdm" aria-label="Spotify" target="_blank" rel="nofollow noopener">
                <SocialIcon type="spotify" />
              </a>
            </div>
          </div>

          <div className="sayhello-form-col">
          <section className="sayhello-card" aria-labelledby="say-hello-heading">
            <h2 id="say-hello-heading">{copy.heading}</h2>
            {sent ? (
              <div className="sayhello-success" role="status">
                <h3>{copy.successTitle}</h3>
                <p>{copy.successText}</p>
              </div>
            ) : (
              <form className="sayhello-form" noValidate onSubmit={onSubmit}>
                <div className="sayhello-names">
                  <Field label={copy.firstName} name="firstname" autoComplete="given-name" />
                  <Field label={copy.lastName} name="lastname" autoComplete="family-name" error={errors.lastname} />
                </div>
                <Field label={copy.emailLabel} name="email" type="email" autoComplete="email" error={errors.email} />
                <Field label={copy.phoneLabel} name="phone" type="tel" autoComplete="tel" />
                <fieldset className="sayhello-regards">
                  <legend>{copy.regards}</legend>
                  {copy.options.map((option) => (
                    <label key={option.value} className="sayhello-option">
                      <input type="radio" name="subject" value={option.value} />
                      <span className="sayhello-radio" aria-hidden="true" />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </fieldset>
                <Field label={copy.message} name="message" multiline error={errors.message} />
                <div className={`sayhello-security${errors.captcha ? ' is-invalid' : ''}`}>
                  <label htmlFor="captcha">
                    <strong>{copy.security}</strong>
                    {copy.securityPrompt}
                  </label>
                  <input id="captcha" name="captcha" inputMode="numeric" aria-invalid={errors.captcha ? true : undefined} />
                  {errors.captcha && <p className="sayhello-error">{errors.captcha}</p>}
                </div>
                <div className="sayhello-submit">
                  <button type="submit">{copy.submit}</button>
                </div>
              </form>
            )}
          </section>
          </div>
        </div>

        <div className="sayhello-sofa photo-frame">
          <Image src="/images/contact-sofa.jpg" alt={copy.sofaAlt} fill sizes="(max-width: 800px) 92vw, 1580px" />
        </div>

        <WowFooter
          copy={locale}
          headline={
            copy.footerTitle ? (
              <>
                {copy.footerTitle.map((line, index) => (
                  <span key={line}>
                    {index > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </>
            ) : undefined
          }
          actionLabel={copy.footerAction}
        />
      </main>
    </>
  )
}

function Field({
  label,
  name,
  type = 'text',
  autoComplete,
  error,
  multiline = false,
}: {
  label: string
  name: string
  type?: string
  autoComplete?: string
  error?: string
  multiline?: boolean
}) {
  return (
    <div className={`sayhello-field${error ? ' is-invalid' : ''}`}>
      <label htmlFor={name}>{label}</label>
      {multiline ? (
        <textarea id={name} name={name} rows={4} aria-invalid={error ? true : undefined} />
      ) : (
        <input id={name} name={name} type={type} autoComplete={autoComplete} aria-invalid={error ? true : undefined} />
      )}
      {error && <p className="sayhello-error">{error}</p>}
    </div>
  )
}
