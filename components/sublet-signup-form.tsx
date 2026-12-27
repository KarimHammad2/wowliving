'use client'

import { FormEvent, useEffect, useState } from 'react'
import { subletSignupCopy } from '@/lib/sublet'
import { useLocale } from './locale-provider'

const mail = 'mail@wowliving.ch'

function UploadIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 50 49.993" aria-hidden="true">
      <path
        fill="#9b5a74"
        d="M28.906 37.495h-7.812a2.338 2.338 0 0 1-2.344-2.344V18.743h-8.564a1.949 1.949 0 0 1-1.377-3.33L23.662.55a1.892 1.892 0 0 1 2.666 0l14.863 14.863a1.949 1.949 0 0 1-1.377 3.33H31.25v16.406a2.338 2.338 0 0 1-2.344 2.346zM50 36.712v10.937a2.338 2.338 0 0 1-2.344 2.346H2.344A2.338 2.338 0 0 1 0 47.649V36.712a2.338 2.338 0 0 1 2.344-2.344h13.281v.781a5.472 5.472 0 0 0 5.469 5.469h7.812a5.472 5.472 0 0 0 5.469-5.469v-.781h13.281A2.338 2.338 0 0 1 50 36.712zm-12.109 8.593a1.953 1.953 0 1 0-1.953 1.953 1.959 1.959 0 0 0 1.953-1.953zm6.25 0a1.953 1.953 0 1 0-1.953 1.953 1.959 1.959 0 0 0 1.953-1.953z"
      />
    </svg>
  )
}

export function SubletSignupForm() {
  const { language } = useLocale()
  const copy = subletSignupCopy[language]
  const [openEnded, setOpenEnded] = useState(false)
  const [files, setFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    setErrors({})
  }, [language])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Record<string, string> = {}
    const required = ['lastname', 'email', 'phone', 'address', 'zip', 'city', 'rooms', 'beds', 'rent', 'floor', 'from']
    if (!openEnded) required.push('to')
    for (const field of required) {
      if (!String(data.get(field) ?? '').trim()) next[field] = copy.required
    }
    const email = String(data.get('email') ?? '').trim()
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = copy.emailInvalid
    if (files.length < 6) next.images = files.length ? copy.imagesInvalid : copy.required
    const answer = String(data.get('captcha') ?? '').trim()
    if (answer !== String(copy.captchaAnswer)) next.captcha = answer ? copy.captchaInvalid : copy.required
    setErrors(next)
    if (Object.keys(next).length) return

    const lines = [...data.entries()]
      .filter(([key, value]) => key !== 'images' && key !== 'captcha' && String(value).trim() !== '')
      .map(([key, value]) => `${key}: ${String(value)}`)
    if (files.length) lines.push(`${copy.mailImages}: ${files.map((file) => file.name).join(', ')} (${copy.mailImagesHint})`)
    window.location.href = `mailto:${mail}?subject=${encodeURIComponent(copy.mailSubject)}&body=${encodeURIComponent(lines.join('\n'))}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="sublet-form-success" role="status">
        <h2>{copy.successTitle}</h2>
        <p>{copy.successText}</p>
      </div>
    )
  }

  return (
    <form className="sublet-form" noValidate onSubmit={onSubmit}>
      <div className="sublet-form-row">
        <Field label={copy.firstName} name="firstname" autoComplete="given-name" />
        <Field label={copy.lastName} name="lastname" autoComplete="family-name" error={errors.lastname} />
      </div>
      <div className="sublet-form-row">
        <Field label={copy.email} name="email" type="email" autoComplete="email" error={errors.email} />
        <Field label={copy.phone} name="phone" type="tel" autoComplete="tel" error={errors.phone} />
      </div>
      <div className="sublet-form-row sublet-form-row--3">
        <Field label={copy.address} name="address" autoComplete="street-address" error={errors.address} />
        <Field label={copy.zip} name="zip" autoComplete="postal-code" error={errors.zip} />
        <Field label={copy.city} name="city" autoComplete="address-level2" error={errors.city} />
      </div>
      <div className="sublet-form-row sublet-form-row--3">
        <Field label={copy.rooms} name="rooms" type="number" min="1" step="0.5" error={errors.rooms} />
        <Field label={copy.area} name="m2" type="number" min="1" />
        <Field label={copy.beds} name="beds" type="number" min="1" error={errors.beds} />
      </div>
      <Field label={copy.rent} name="rent" type="number" min="1" error={errors.rent} />
      <div className="sublet-form-row sublet-form-row--meta">
        <Field label={copy.floor} name="floor" type="number" min="0" error={errors.floor} />
        <fieldset className="sublet-form-choice">
          <legend>{copy.facilities}</legend>
          <div className="sublet-form-choice-options sublet-form-choice-options--stack">
            <Choice type="checkbox" name="elevator" value="Ja" label={copy.elevator} />
            <Choice type="checkbox" name="balcony" value="Ja" label={copy.balcony} />
          </div>
        </fieldset>
        <div className={`sublet-form-field${errors.owner ? ' is-invalid' : ''}`}>
          <label htmlFor="owner">{copy.owner}</label>
          <select id="owner" name="owner" defaultValue="">
            <option value="">{copy.pleaseSelect}</option>
            <option value={copy.ownerYes}>{copy.ownerYes}</option>
            <option value={copy.ownerSelf}>{copy.ownerSelf}</option>
            <option value={copy.ownerHelp}>{copy.ownerHelp}</option>
          </select>
        </div>
      </div>
      <fieldset className="sublet-form-choice">
        <legend>{copy.pets}</legend>
        <div className="sublet-form-choice-options">
          <Choice type="radio" name="pets" value={copy.petsYes} label={copy.petsYes} />
          <Choice type="radio" name="pets" value={copy.petsNo} label={copy.petsNo} />
          <Choice type="radio" name="pets" value={copy.petsUnsure} label={copy.petsUnsure} />
        </div>
      </fieldset>
      <div className="sublet-form-row">
        <Field label={copy.from} name="from" type="date" error={errors.from} />
        <Field label={copy.to} name="to" type="date" error={errors.to} hidden={openEnded} />
      </div>
      <label className="sublet-form-indefinite">
        <input type="checkbox" name="openEnded" value="Ja" checked={openEnded} onChange={(event) => setOpenEnded(event.target.checked)} />
        <span className="sublet-form-tick" aria-hidden="true" />
        <span>
          <strong>{copy.indefinite}</strong>
          <span>{copy.indefiniteHint}</span>
        </span>
      </label>
      <div className={`sublet-form-field${errors.images ? ' is-invalid' : ''}`}>
        <label htmlFor="images">{copy.images}</label>
        <label className="sublet-form-upload">
          <input
            id="images"
            name="images"
            type="file"
            accept="image/jpeg,image/png,.jpg,.jpeg,.png"
            multiple
            onChange={(event) => setFiles([...event.currentTarget.files ?? []])}
          />
          {files.length ? (
            <ul>
              {files.map((file) => <li key={`${file.name}-${file.size}`}>{file.name}</li>)}
            </ul>
          ) : null}
          <UploadIcon />
        </label>
        {errors.images ? <p className="sublet-form-error">{errors.images}</p> : null}
      </div>
      <div className="sublet-form-field">
        <label htmlFor="comment">{copy.comment}</label>
        <textarea id="comment" name="comment" rows={3} />
      </div>
      <div className={`sublet-form-security${errors.captcha ? ' is-invalid' : ''}`}>
        <label htmlFor="captcha">
          <strong>{copy.security}</strong>
          {copy.securityPrompt}
        </label>
        <input id="captcha" name="captcha" inputMode="numeric" aria-invalid={errors.captcha ? true : undefined} />
        {errors.captcha ? <p className="sublet-form-error">{errors.captcha}</p> : null}
      </div>
      <div className="sublet-form-submit">
        <button type="submit">{copy.submit}</button>
      </div>
    </form>
  )
}

function Field({
  label,
  name,
  type = 'text',
  autoComplete,
  error,
  hidden,
  min,
  step,
}: {
  label: string
  name: string
  type?: string
  autoComplete?: string
  error?: string
  hidden?: boolean
  min?: string
  step?: string
}) {
  const emptyDate = type === 'date'
  return (
    <div className={`sublet-form-field${error ? ' is-invalid' : ''}`} hidden={hidden || undefined}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={hidden ? undefined : name}
        type={type}
        autoComplete={autoComplete}
        min={min}
        step={step}
        data-empty={emptyDate ? '' : undefined}
        aria-invalid={error ? true : undefined}
        onInput={emptyDate ? (event) => {
          const input = event.currentTarget
          if (input.value) input.removeAttribute('data-empty')
          else input.setAttribute('data-empty', '')
        } : undefined}
      />
      {error ? <p className="sublet-form-error">{error}</p> : null}
    </div>
  )
}

function Choice({
  type,
  name,
  value,
  label,
}: {
  type: 'checkbox' | 'radio'
  name: string
  value: string
  label: string
}) {
  const id = `${name}-${value}`
  return (
    <label className="sublet-form-choice-option" htmlFor={id}>
      <input id={id} type={type} name={name} value={value} />
      <span className="sublet-form-tick" aria-hidden="true" />
      <span>{label}</span>
    </label>
  )
}
