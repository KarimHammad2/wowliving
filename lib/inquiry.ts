import type { Language } from '@/components/locale-provider'
import type { Apartment } from '@/lib/site'

const inquiryLocationByCity: Record<string, string> = {
  Basel: 'basel',
  Zug: 'zug',
  Hünenberg: 'zug',
  Walchwil: 'zug',
  Luzern: 'lucerne',
  Zürich: 'zurich',
  Schwyz: 'schwyz',
  Solothurn: 'solothurn',
}

export const inquiryLocations = [
  { value: 'zurich', de: 'Zürich', en: 'Zurich' },
  { value: 'zug', de: 'Zug', en: 'Zug' },
  { value: 'basel', de: 'Basel', en: 'Basel' },
  { value: 'schwyz', de: 'Schwyz', en: 'Schwyz' },
  { value: 'lucerne', de: 'Luzern', en: 'Lucerne' },
  { value: 'solothurn', de: 'Solothurn', en: 'Solothurn' },
] as const

export const inquiryProperties = [
  'Am Kanal 32, 6035 Perlen',
  'Am Wasser 161, 8049 Zürich',
  'Birkenmatt 25, 6343 Rotkreuz',
  'Bläsiring 115, 4057 Basel',
  'Bristenweg 10, 4054 Basel',
  'Bundesstrasse 6, 6300 Zug',
  'Chamerstrasse 23, 6331 Hünenberg',
  'Dattenmattring 2, 6010 Kriens',
  'Elisabethenstrasse 44, 8004 Zürich',
  'Flurweid 8a, 6033 Buchrain',
  'Freischützgasse 14, 8004 Zürich',
  'Giselihalde 13, 6006 Luzern',
  'Hertizentrum 11, 6300 Zug',
  'Hirtenhofring 30, 6005 Luzern',
  'Hochstrasse 56, 4053 Basel',
  'Hünenbergerstrasse 49c, 6330 Cham',
  'Hüöbli 7, 8808 Pfäffikon SZ',
  'Industriestrasse 2d, 6010 Kriens',
  'Industriestrasse 70, 6300 Zug',
  'Kannenfeldstrasse 12, 4056 Basel',
  'Kannenfeldstrasse 55, 4056 Basel',
  'Landenbergstrasse 3c, 6005 Luzern',
  'Landenbergstrasse 9, 6005 Luzern',
  'Lothringerstrasse 169, 4056 Basel',
  'Lüssirainstrasse 59, 6301 Zug',
  'Marktgasse 3, 4051 Basel',
  'Moosmattstrasse 49, 6005 Luzern',
  'Papieri-Ring 5, 6330 Cham',
  'Rheingasse 25, 4058 Basel',
  'Schädrütistrasse 29, 6006 Luzern',
  'Segetzpark 23, 4500 Solothurn',
  'Sonnentalstrasse 13, 8600 Dübendorf',
  'Strassburgerallee 1, 4055 Basel',
  'Surenweg 2a, 6313 Walchwil',
  'Taubenhausstrasse 2, 6005 Luzern',
  'Tirolerweg 2, 6300 Zug',
  'Tribschengasse 2, 6005 Luzern',
  'Unter Altstadt 21, 6300 Zug',
  'Untere Weidstrasse 18, 6343 Rotkreuz',
  'Vonmattstrasse 22, 6003 Luzern',
  'Waffenplatzstrasse 36, 8002 Zürich',
  'Zollstrasse 14, 8005 Zürich',
  'Zugerbergstrasse 29, 6301 Zug',
  'Zürichstrasse 64, 6004 Luzern',
] as const

export const inquiryCopy = {
  EN: {
    phone: '+41 41 552 33 33',
    callTitle: "Don't feel like filling out fields?",
    callText: '– easy, just call us: +41 41 552 33 33',
    title: 'Request a quote now',
    titleAccent: '– get an offer in 30 minutes',
    company: 'company',
    name: 'Name*',
    email: 'E-mail*',
    phoneField: 'Phone*',
    adult: 'Adult',
    children: 'Children',
    pets: 'pets',
    location: 'Preferred location*',
    property: 'Preferred property',
    pleaseSelect: '-- Please select',
    checkIn: 'Check in*',
    checkOut: 'Check out*',
    indefinite: 'Indefinite tenancy',
    indefiniteHint: 'I would like to rent the apartment indefinitely.',
    comment: 'comment',
    security: 'Security question:',
    securityPrompt: 'What is the sum of one and four?',
    submit: 'Send inquiry',
    successTitle: 'Thank you.',
    successText: 'Your inquiry is in. We will send an offer within 30 minutes.',
    required: 'Please fill in this field.',
    emailInvalid: 'Please enter a valid e-mail address.',
    captchaInvalid: 'That answer is not correct.',
  },
  DE: {
    phone: '+41 41 552 33 33',
    callTitle: 'Keine Lust Felder auszufüllen?',
    callText: '– easy, ruf uns an: +41 41 552 33 33',
    title: 'Jetzt anfragen',
    titleAccent: '– Offerte in 30min',
    company: 'Firma',
    name: 'Name*',
    email: 'E-Mail*',
    phoneField: 'Telefon*',
    adult: 'Erwachsene',
    children: 'Kinder',
    pets: 'Haustiere',
    location: 'Bevorzugter Standort*',
    property: 'Bevorzugte Liegenschaft',
    pleaseSelect: '-- Bitte wählen',
    checkIn: 'Check-in*',
    checkOut: 'Check-out*',
    indefinite: 'Unbefristetes Mietverhältnis',
    indefiniteHint: 'Ich möchte das Apartment auf unbestimmte Zeit mieten.',
    comment: 'Kommentar',
    security: 'Sicherheitsfrage:',
    securityPrompt: 'Was ist die Summe von Eins und Vier?',
    submit: 'Anfrage senden',
    successTitle: 'Danke.',
    successText: 'Ihre Anfrage ist unterwegs. Sie erhalten die Offerte innerhalb von 30 Minuten.',
    required: 'Bitte ausfüllen.',
    emailInvalid: 'Bitte eine gültige E-Mail-Adresse eingeben.',
    captchaInvalid: 'Die Antwort ist nicht korrekt.',
  },
} as const

export type InquiryCopy = (typeof inquiryCopy)[Language]

export function inquiryLocationForCity(city: string) {
  return inquiryLocationByCity[city] ?? ''
}

export function inquiryPropertyForApartment(apartment: Pick<Apartment, 'address'>) {
  const street = apartment.address.split(',')[0]?.trim().toLowerCase() ?? ''
  if (!street) return ''
  return inquiryProperties.find((property) => property.toLowerCase().startsWith(street)) ?? ''
}
