'use client'

import { FormEvent, useState } from 'react'

const mail = 'mail@wowliving.ch'

export function SubletSignupForm() {
  const [openEnded, setOpenEnded] = useState(false)
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const lines = [...data.entries()]
      .filter(([key, value]) => key !== 'bilder' && String(value).trim() !== '')
      .map(([key, value]) => `${key}: ${String(value)}`)
    const files = data.getAll('bilder').filter((value) => value instanceof File && value.name)
    if (files.length) lines.push(`Bilder: ${files.map((file) => (file as File).name).join(', ')} (bitte separat senden)`)
    const body = encodeURIComponent(lines.join('\n'))
    window.location.href = `mailto:${mail}?subject=${encodeURIComponent('Untermiete Anmeldung')}&body=${body}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="sublet-form sublet-form-success">
        <h2>Danke für deine Anmeldung.</h2>
        <p>Dein E-Mail-Programm öffnet sich mit den Angaben. Bilder hängst du am besten direkt an die Nachricht an.</p>
      </div>
    )
  }

  return (
    <form className="sublet-form" onSubmit={onSubmit}>
      <div className="sublet-form-grid">
        <label>Vorname<input name="Vorname" autoComplete="given-name" /></label>
        <label>Nachname*<input name="Nachname" autoComplete="family-name" required /></label>
        <label>E-Mail*<input name="E-Mail" type="email" autoComplete="email" required /></label>
        <label>Telefon*<input name="Telefon" type="tel" autoComplete="tel" required /></label>
        <label className="sublet-form-wide">Adresse*<input name="Adresse" autoComplete="street-address" required /></label>
        <label>PLZ*<input name="PLZ" autoComplete="postal-code" required /></label>
        <label>Ort*<input name="Ort" autoComplete="address-level2" required /></label>
        <label>Zimmer*<input name="Zimmer" type="number" min="1" step="0.5" required /></label>
        <label>m2<input name="m2" type="number" min="1" /></label>
        <label>Betten*<input name="Betten" type="number" min="1" required /></label>
        <label>Miete inkl. NK*<input name="Miete inkl. NK" type="number" min="1" required /></label>
        <label>Stockwerk*<input name="Stockwerk" type="number" min="0" required /></label>
        <label>
          Vermieter vorinformiert
          <select name="Vermieter vorinformiert" defaultValue="">
            <option value="">— Bitte wählen</option>
            <option value="Ja">Ja</option>
            <option value="Ich bin Eigentümer:in">Ich bin Eigentümer:in</option>
            <option value="Ich benötige Hilfe">Ich benötige Hilfe</option>
          </select>
        </label>
      </div>
      <fieldset className="sublet-form-checks">
        <legend>Ausstattung</legend>
        <label><input type="checkbox" name="Einrichtung" value="Ja" />Einrichtung</label>
        <label><input type="checkbox" name="Lift" value="Ja" />Lift</label>
        <label><input type="checkbox" name="Balkon" value="Ja" />Balkon</label>
      </fieldset>
      <fieldset className="sublet-form-checks">
        <legend>Haustiere erlaubt</legend>
        <label><input type="radio" name="Haustiere erlaubt" value="Ja" />Ja</label>
        <label><input type="radio" name="Haustiere erlaubt" value="Nein" />Nein</label>
        <label><input type="radio" name="Haustiere erlaubt" value="Nicht sicher" />Nicht sicher</label>
      </fieldset>
      <div className="sublet-form-grid">
        <label>Untermiete ab*<input name="Untermiete ab" type="date" required /></label>
        <label>Untermiete bis{openEnded ? '' : '*'}<input name="Untermiete bis" type="date" required={!openEnded} disabled={openEnded} /></label>
      </div>
      <label className="sublet-form-check">
        <input type="checkbox" name="Unbefristete Untermiete" value="Ja" checked={openEnded} onChange={(event) => setOpenEnded(event.target.checked)} />
        Unbefristete Untermiete. Ich möchte das Apartment auf unbestimmte Zeit untervermieten.
      </label>
      <label className="sublet-form-wide sublet-form-file">
        Mindestens 6 Bilder im Querformat + Grundriss*
        <input name="bilder" type="file" accept="image/*,.pdf" multiple required />
      </label>
      <label className="sublet-form-wide">
        Kommentar
        <textarea name="Kommentar" rows={5} />
      </label>
      <button className="sublet-cta" type="submit">Anmelden</button>
    </form>
  )
}
