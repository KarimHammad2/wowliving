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

const englishCityNames: Partial<Record<CityName, string>> = {
  Zürich: 'Zurich',
  Luzern: 'Lucerne',
}

export function cityDisplayName(city: string, language: 'DE' | 'EN' = 'DE') {
  if (language !== 'EN') return city
  return englishCityNames[city as CityName] ?? city
}

export function apartmentPath(apartment: Pick<Apartment, 'id' | 'city'>) {
  return `/serviced-apartments/${citySlug(apartment.city)}/apartments/${apartment.id}`
}

export function apartmentInquiryPath(apartment: Pick<Apartment, 'id'>) {
  return `/inquiry?apartment=${encodeURIComponent(apartment.id)}`
}

export function findApartment(city: string, id: string) {
  return baselApartments.find((apartment) => apartment.id === id && citySlug(apartment.city) === city.toLowerCase()) ?? null
}

export function findApartmentById(id: string) {
  return baselApartments.find((apartment) => apartment.id === id) ?? null
}

export const phoneDisplay = '+41 41 552 33 33'
export const phoneHref = 'tel:+41415523333'

export type IncludedService = {
  label: string
  description: string
}

export const includedServices: Record<'DE' | 'EN', Record<string, IncludedService>> = {
  DE: {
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
  },
  EN: {
    'Zweiwöchentliche Reinigung': {
      label: 'Bi-weekly cleaning',
      description: 'Our cleaning team takes care of your apartment every other week. The cleaning includes the floors, the kitchen surfaces and the bathroom.',
    },
    'Inkl. Nebenkosten': {
      label: 'Additional costs incl.',
      description: 'The costs for house maintenance, the lift, electricity and water are included in the price.',
    },
    'Komplett möbliert': {
      label: 'Fully furnished',
      description: 'Fully furnished means everything from the bed or the coffee machine to the bed linen and the dishes.',
    },
    '24/7 Check In': {
      label: '24/7 Check In',
      description: 'We offer you the option of a self-check-in at all of our locations. We will visit you personally the next working day to answer all your questions.',
    },
    'Digitaler WOW Guide': {
      label: 'Digital WOW Guide',
      description: 'Questions about recycling or washing regulations? Check our WOW Guide, there you will find all relevant information about your apartment.',
    },
    'Sonos System': {
      label: 'Sonos System',
      description: 'Of course, music should not be missing in your serviced apartment, with our playlists we guarantee you groovy hours.',
    },
    'Flexibler Mietvertrag': {
      label: 'Flexible rental contract',
      description: 'With a notice period of just 30 days, we offer you a flexible rental model. So that your rental contract is as flexible as your life.',
    },
    'Wifi & TV': {
      label: 'Wifi & TV',
      description: 'Our apartments all have a high-speed internet connection, perfect for home office or the next Netflix marathon.',
    },
    'Anmeldung möglich': {
      label: 'Registration possible',
      description: '',
    },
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
    ['Serviced Apartments', '/serviced-apartments'],
    ['Business Apartments', '/business-apartment'],
    ['Untermiete', '/untermiete'],
  ],
  [
    ['Living in a Podcast', '/podcast'],
    ['News', '/news'],
    ['Was ist ein Serviced Apartment?', '/what-is-serviced-apartment'],
  ],
] as const

export const footerGroupsEn = [
  [
    ['About', '/about'],
    ['Concept', '/concept'],
    ['Partner up', '/partner'],
    ['Philosophy', '/philosophy'],
    ['Contact', '/contact'],
  ],
  [
    ['Serviced Apartments', '/serviced-apartments'],
    ['Business Apartments', '/business-apartment'],
    ['Subletting', '/untermiete'],
  ],
  [
    ['Living in a Podcast', '/podcast'],
    ['News', '/news'],
    ['What is a serviced apartment?', '/what-is-serviced-apartment'],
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
  ['Serviced Apartments', '/serviced-apartments'],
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
  isNew?: boolean
}

export const baselApartments: Apartment[] = [
  {
    id: 'listing-01',
    title: 'Rheingasse 25, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 37,
    address: 'Rheingasse 25, Basel',
    images: ['/images/listings/apt-01-1.jpg', '/images/listings/apt-01-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-02',
    title: 'Kannenfeldstrasse 12, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 46,
    address: 'Kannenfeldstrasse 12, Basel',
    images: ['/images/listings/apt-02-1.jpg', '/images/listings/apt-02-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-03',
    title: 'Rheingasse 25, Basel',
    city: 'Basel',
    price: 'CHF 3500 - 4000',
    rooms: 3.5,
    area: 61,
    address: 'Rheingasse 25, Basel',
    images: ['/images/listings/apt-03-1.jpg', '/images/listings/apt-03-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-04',
    title: 'Lothringerstrasse 169, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 47,
    address: 'Lothringerstrasse 169, Basel',
    images: ['/images/listings/apt-04-1.jpg', '/images/listings/apt-04-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-05',
    title: 'Lothringerstrasse 169, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 3.5,
    area: 61,
    address: 'Lothringerstrasse 169, Basel',
    images: ['/images/listings/apt-05-1.jpg', '/images/listings/apt-05-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-06',
    title: 'Kannenfeldstrasse 55, Basel',
    city: 'Basel',
    price: 'CHF 3000 - 3500',
    rooms: 3,
    area: 62,
    address: 'Kannenfeldstrasse 55, Basel',
    images: ['/images/listings/apt-06-1.jpg', '/images/listings/apt-06-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-07',
    title: 'Strassburgerallee 1, Basel',
    city: 'Basel',
    price: 'CHF 2000 - 2500',
    rooms: 2.5,
    area: 44,
    address: 'Strassburgerallee 1, Basel',
    images: ['/images/listings/apt-07-1.jpg', '/images/listings/apt-07-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-08',
    title: 'Bristenweg 10, Basel',
    city: 'Basel',
    price: 'CHF 2000 - 2500',
    rooms: 1.5,
    area: 28,
    address: 'Bristenweg 10, Basel',
    images: ['/images/listings/apt-08-1.jpg', '/images/listings/apt-08-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-09',
    title: 'Bristenweg 10, Basel',
    city: 'Basel',
    price: 'CHF 1500 - 2000',
    rooms: 1.5,
    area: 25,
    address: 'Bristenweg 10, Basel',
    images: ['/images/listings/apt-09-1.jpg', '/images/listings/apt-09-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-10',
    title: 'Bristenweg 10, Basel',
    city: 'Basel',
    price: 'CHF 2000 - 2500',
    rooms: 1.5,
    area: 31,
    address: 'Bristenweg 10, Basel',
    images: ['/images/listings/apt-10-1.jpg', '/images/listings/apt-10-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-11',
    title: 'Strassburgerallee 1, Basel',
    city: 'Basel',
    price: 'CHF 1500 - 2000',
    rooms: 1.5,
    area: 30,
    address: 'Strassburgerallee 1, Basel',
    images: ['/images/listings/apt-11-1.jpg', '/images/listings/apt-11-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-12',
    title: 'Strassburgerallee 1, Basel',
    city: 'Basel',
    price: 'CHF 1500 - 2000',
    rooms: 1.5,
    area: 24,
    address: 'Strassburgerallee 1, Basel',
    images: ['/images/listings/apt-12-1.jpg', '/images/listings/apt-12-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-13',
    title: 'Bristenweg 10, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 45,
    address: 'Bristenweg 10, Basel',
    images: ['/images/listings/apt-13-1.jpg', '/images/listings/apt-13-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-14',
    title: 'Kannenfeldstrasse 12, Basel',
    city: 'Basel',
    price: 'CHF 1500 - 2000',
    rooms: 1.5,
    area: 30,
    address: 'Kannenfeldstrasse 12, Basel',
    images: ['/images/listings/apt-14-1.jpg', '/images/listings/apt-14-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-15',
    title: 'Kannenfeldstrasse 12, Basel',
    city: 'Basel',
    price: 'CHF 3500 - 4000',
    rooms: 3.5,
    area: 86,
    address: 'Kannenfeldstrasse 12, Basel',
    images: ['/images/listings/apt-15-1.jpg', '/images/listings/apt-15-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-16',
    title: 'Strassburgerallee 1, Basel',
    city: 'Basel',
    price: 'CHF 2000 - 2500',
    rooms: 2.5,
    area: 45,
    address: 'Strassburgerallee 1, Basel',
    images: ['/images/listings/apt-16-1.jpg', '/images/listings/apt-16-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-17',
    title: 'Bristenweg 10, Basel',
    city: 'Basel',
    price: 'CHF 2500 - 3000',
    rooms: 2.5,
    area: 45,
    address: 'Bristenweg 10, Basel',
    images: ['/images/listings/apt-17-1.jpg', '/images/listings/apt-17-2.jpg'],
    isNew: true,
  },
  {
    id: 'listing-18',
    title: 'Chamerstrasse 23, Hünenberg',
    city: 'Hünenberg',
    price: 'CHF 4000 - 4500',
    rooms: 3.5,
    area: 73,
    address: 'Chamerstrasse 23, Hünenberg',
    images: ['/images/listings/apt-19-1.jpg', '/images/listings/apt-19-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-19',
    title: 'Industriestrasse 70, Zug',
    city: 'Zug',
    price: 'CHF 2500 - 3000',
    rooms: 1.5,
    area: 32,
    address: 'Industriestrasse 70, Zug',
    images: ['/images/listings/apt-20-1.jpg', '/images/listings/apt-20-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-20',
    title: 'Industriestrasse 70, Zug',
    city: 'Zug',
    price: 'CHF 3500 - 4000',
    rooms: 2.5,
    area: 42,
    address: 'Industriestrasse 70, Zug',
    images: ['/images/listings/apt-21-1.jpg', '/images/listings/apt-21-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-21',
    title: 'Industriestrasse 70, Zug',
    city: 'Zug',
    price: 'CHF 2500 - 3000',
    rooms: 1.5,
    area: 38,
    address: 'Industriestrasse 70, Zug',
    images: ['/images/listings/apt-22-1.jpg', '/images/listings/apt-22-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-22',
    title: 'Industriestrasse 70, Zug',
    city: 'Zug',
    price: 'CHF 2500 - 3000',
    rooms: 1.5,
    area: 30,
    address: 'Industriestrasse 70, Zug',
    images: ['/images/listings/apt-23-1.jpg', '/images/listings/apt-23-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-23',
    title: 'Industriestrasse 70, Zug',
    city: 'Zug',
    price: 'CHF 2500 - 3000',
    rooms: 1.5,
    area: 25,
    address: 'Industriestrasse 70, Zug',
    images: ['/images/listings/apt-24-1.jpg', '/images/listings/apt-24-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-24',
    title: 'Chamerstrasse 23, Hünenberg',
    city: 'Hünenberg',
    price: 'CHF 2500 - 3000',
    rooms: 1.5,
    area: 50,
    address: 'Chamerstrasse 23, Hünenberg',
    images: ['/images/listings/apt-25-1.jpg', '/images/listings/apt-25-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-25',
    title: 'Chamerstrasse 23, Hünenberg',
    city: 'Hünenberg',
    price: 'CHF 3000 - 3500',
    rooms: 2.5,
    area: 50,
    address: 'Chamerstrasse 23, Hünenberg',
    images: ['/images/listings/apt-26-1.jpg', '/images/listings/apt-26-2.jpg'],
    isNew: false,
  },
  {
    id: 'listing-26',
    title: 'Surenweg 2a, Walchwil',
    city: 'Walchwil',
    price: 'CHF 8000 - 8500',
    rooms: 5.5,
    area: 180,
    address: 'Surenweg 2a, Walchwil',
    images: ['/images/listings/apt-28-1.jpg', '/images/listings/apt-28-2.jpg'],
    isNew: false,
  },
]

const cityApartmentNames: Partial<Record<CityName, string[]>> = {
  Zug: ['Zug', 'Hünenberg', 'Walchwil'],
}

export function apartmentsForCity(city: string) {
  const names = cityApartmentNames[city as CityName] ?? [city]
  return baselApartments.filter((apartment) => names.includes(apartment.city))
}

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
