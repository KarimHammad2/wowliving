export const cities = ['Basel', 'Zug', 'Luzern', 'Zürich', 'Schwyz', 'Solothurn'] as const

export type CityName = (typeof cities)[number]

export function citySlug(city: string) {
  return city.toLowerCase().replace('ü', 'u')
}

export function cityPath(city: string) {
  return `/serviced-apartments/${citySlug(city)}`
}

export function cityNameFromSlug(slug: string) {
  return cities.find((city) => citySlug(city) === slug.toLowerCase()) ?? null
}

export const phoneDisplay = '+41 41 552 33 33'
export const phoneHref = 'tel:+41415523333'

export type IncludedService = {
  label: string
  description: string
}

export const includedServices: Record<string, IncludedService> = {
  'Zweiwöchentliche Reinigung': {
    label: 'Zweiwöchentliche Reinigung',
    description: 'Jede zweite Wochen kümmert sich unser Reinigungsteam um Deine Wohnung.',
  },
  'Inkl. Nebenkosten': {
    label: 'Inkl. Nebenkosten',
    description: 'Die Kosten für die Hauswartung, den Lift, den Strom und das Wasser sind im Preis inkludiert.',
  },
  'Komplett möbliert': {
    label: 'Komplett möbliert',
    description: 'Komplett heisst für uns alles vom Bett oder der Kaffeemaschine über die Bettwäsche bis zum Kochtopf.',
  },
  '24/7 Check In': {
    label: '24/7 Check In',
    description:
      'Wir bieten Dir an all unseren Standorten die Möglichkeit auf ein Self-Check In. Am nächsten Arbeitstag besuchen wir Dich persönlich, um alle Deine Fragen zu beantworten.',
  },
  'Digitaler WOW Guide': {
    label: 'Digitaler WOW Guide',
    description:
      'Fragen zum Recycling oder der Waschordnung? Check unseren WOW Guide, dort findest Du alle relevanten Informationen rund um Dein Apartment.',
  },
  'Sonos System': {
    label: 'Sonos System',
    description:
      'Eine gute Soundanlage darf in Deinem Serviced Apartment nicht fehlen. Mit unseren Playlisten garantieren wir Dir groovige Stunden.',
  },
  'Flexibler Mietvertrag': {
    label: 'Flexibler Mietvertrag',
    description:
      'Mit einer Kündigungsfrist von lediglich 30 Tagen bieten wir Dir ein flexibles Mietmodell. Damit Dein Mietvertrag so flexibel ist wie Dein Leben.',
  },
  'Wifi & TV': {
    label: 'Wifi & TV',
    description:
      'Unsere Apartments verfügen alle über eine High-Speed Internetleitung, perfekt für Home-Office oder den nächsten Netflix-Marathon.',
  },
  'Anmeldung möglich': {
    label: 'Anmeldung möglich',
    description: '',
  },
}

export const serviceRows = [
  ['Zweiwöchentliche Reinigung', 'Inkl. Nebenkosten', 'Komplett möbliert'],
  ['24/7 Check In', 'Digitaler WOW Guide', 'Sonos System'],
  ['Flexibler Mietvertrag', 'Wifi & TV', 'Anmeldung möglich'],
] as const

/** Homepage featured grid — same cities as wowliving.ch/de */
export const featuredApartments = [
  {
    city: 'Basel',
    rooms: '2.5 Zimmer Serviced Apartments',
    image: '/images/featured-basel-25.jpg',
    href: '/serviced-apartments/basel/apartments',
  },
  {
    city: 'Zürich',
    rooms: '2.5 Zimmer Serviced Apartments',
    image: '/images/featured-zurich-25.webp',
    href: '/serviced-apartments/zurich',
  },
  {
    city: 'Zürich',
    rooms: '3.5 Zimmer Serviced Apartments',
    image: '/images/featured-zurich-35.webp',
    href: '/serviced-apartments/zurich',
  },
  {
    city: 'Schwyz',
    rooms: '3.5 Zimmer Serviced Apartments',
    image: '/images/featured-schwyz-35.webp',
    href: '/serviced-apartments/schwyz',
  },
] as const

export const footerGroups = [
  [
    ['Über uns', '/about'],
    ['Konzept', '/concept'],
    ['Partner up', '/partner'],
    ['Philosophie', '/philosophy'],
    ['Kontakt', '/contact'],
  ],
  [
    ['Serviced Apartments', '/serviced-apartments/basel'],
    ['Business Apartments', '/business-apartment'],
    ['Untermiete', '/untermiete'],
    ['Q&A', '/faq'],
  ],
  [
    ['Living in a Podcast', '/podcast'],
    ['News', '/news'],
    ['Was ist ein Serviced Apartment?', '/what-is-serviced-apartment'],
  ],
] as const

export const menuPrimary = [
  ['Über uns', '/about'],
  ['Konzept', '/concept'],
  ['Partner up', '/partner'],
  ['Philosophie', '/philosophy'],
  ['Kontakt', '/contact'],
] as const

export const menuSecondary = [
  ['Serviced Apartments', '/serviced-apartments/basel'],
  ['Business Apartments', '/business-apartment'],
  ['Untermiete', '/untermiete'],
] as const

export type Apartment = {
  id: string
  title: string
  city: string
  price: string
  rooms: number
  area: number
  address: string
  images: string[]
}

export const baselApartments: Apartment[] = [
  {
    id: 'basel-rheingasse-1',
    title: 'Rheingasse 25, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 37,
    address: 'Rheingasse 25, Basel',
    images: ['/images/listing-basel-1.jpg'],
  },
  {
    id: 'basel-rheingasse-2',
    title: 'Rheingasse 25, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 37,
    address: 'Rheingasse 25, Basel',
    images: ['/images/listing-basel-2.jpg'],
  },
  {
    id: 'basel-rheingasse-3',
    title: 'Rheingasse 25, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 37,
    address: 'Rheingasse 25, Basel',
    images: ['/images/listing-basel-3.jpg'],
  },
  {
    id: 'basel-rheingasse-4',
    title: 'Rheingasse 25, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 37,
    address: 'Rheingasse 25, Basel',
    images: ['/images/listing-basel-4.jpg'],
  },
]

export type CityPageContent = {
  heroImage?: string
  heroAlt?: string
  intro: string[]
  info?: string[]
  hasListings?: boolean
}

const baselCity: CityPageContent = {
  heroImage: '/images/basel-building.jpg',
  heroAlt: 'Wohnhaus der WOW Living Apartments in Basel',
  hasListings: true,
  intro: [
    'Basel liegt am Rhein im Dreiländereck Schweiz–Deutschland–Frankreich. Die Stadt verbindet historische Altstadt mit modernem Stadtleben und gilt als wichtiges Kultur- und Wirtschaftszentrum.',
    'Das Leben in Basel ist vielseitig und international geprägt. Das Wohnen ist zwar teuer, bietet aber eine hohe Lebensqualität, gute Verkehrsanbindung und viele Freizeitmöglichkeiten am Rhein.',
  ],
  info: [
    'Basel liegt im Nordwesten der Schweiz am Rhein, direkt an der Grenze zu Deutschland und Frankreich. Die Stadt verbindet historische Architektur mit moderner Urbanität und gilt als wichtiges Kultur- und Wirtschaftszentrum der Region.',
    'Das Leben in Basel ist geprägt von einer hohen Lebensqualität. Die Altstadt mit ihren engen Gassen, kleinen Cafés und dem imposanten Basler Münster verleiht der Stadt einen besonderen Charme. Gleichzeitig sorgen zahlreiche Parks und das Rheinufer für viel Naherholung. Im Sommer ist das «Rheinschwimmen» eine beliebte Freizeitaktivität.',
    'Basel ist international ausgerichtet, unter anderem durch die Pharmaindustrie und Unternehmen wie Novartis. Viele Menschen aus verschiedenen Ländern leben und arbeiten hier, was die Stadt kulturell vielfältig macht.',
    'Das Wohnen in Basel ist attraktiv, aber vergleichsweise teuer. Besonders zentrale Quartiere sind gefragt. Dafür profitieren Bewohnerinnen und Bewohner von einem gut ausgebauten öffentlichen Verkehr, kurzen Wegen und einem breiten Angebot an Bildung, Kultur und Freizeitmöglichkeiten.',
  ],
}

export const cityPages: Record<string, CityPageContent> = {
  basel: baselCity,
  zug: {
    intro: ['Informationen zu Serviced Apartments in Zug folgen.'],
  },
  luzern: {
    intro: ['Informationen zu Serviced Apartments in Luzern folgen.'],
  },
  zurich: {
    intro: ['Informationen zu Serviced Apartments in Zürich folgen.'],
  },
  schwyz: {
    intro: ['Informationen zu Serviced Apartments in Schwyz folgen.'],
  },
  solothurn: {
    intro: ['Informationen zu Serviced Apartments in Solothurn folgen.'],
  },
}

export function cityPageContent(slug: string) {
  return cityPages[slug.toLowerCase()] ?? null
}
