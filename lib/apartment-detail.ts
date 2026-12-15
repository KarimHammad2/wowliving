import { inquiryProperties } from '@/lib/inquiry'
import type { Apartment } from '@/lib/site'

export type DetailLanguage = 'de' | 'en'

export type TravelMode = 'transit' | 'driving' | 'walking'

type Place = { de: string; en: string; minutes: number; mode: TravelMode }

const stationWalk: Record<string, number> = {
  Basel: 8,
  Zürich: 6,
  Zug: 4,
  Luzern: 7,
  Schwyz: 9,
  Solothurn: 6,
  Hünenberg: 10,
  Walchwil: 12,
}

const nearby: Record<string, Place[]> = {
  Basel: [
    { de: 'Bahnhof Basel', en: 'Train Station Basel', minutes: 14, mode: 'transit' },
    { de: 'Flughafen Basel', en: 'Airport Basel', minutes: 18, mode: 'driving' },
    { de: 'Stadtzentrum Basel', en: 'Center Basel', minutes: 5, mode: 'transit' },
    { de: 'Rabgäss Einkaufszentrum', en: 'Rabgäss Shopping Center', minutes: 6, mode: 'walking' },
  ],
  Zürich: [
    { de: 'Bahnhof Zürich', en: 'Train Station Zurich', minutes: 7, mode: 'transit' },
    { de: 'Flughafen Zürich', en: 'Airport Zurich', minutes: 22, mode: 'driving' },
    { de: 'Stadtzentrum Zürich', en: 'Center Zurich', minutes: 10, mode: 'transit' },
    { de: 'Europallee', en: 'Europallee', minutes: 8, mode: 'walking' },
  ],
  Zug: [
    { de: 'Bahnhof Zug', en: 'Train Station Zug', minutes: 4, mode: 'transit' },
    { de: 'Zugersee', en: 'Lake Zug', minutes: 8, mode: 'walking' },
    { de: 'Altstadt Zug', en: 'Center Zug', minutes: 6, mode: 'transit' },
    { de: 'Metalli', en: 'Metalli', minutes: 5, mode: 'walking' },
  ],
  Luzern: [
    { de: 'Luzern Bahnhof', en: 'Train Station Lucerne', minutes: 7, mode: 'transit' },
    { de: 'Vierwaldstättersee', en: 'Lake Lucerne', minutes: 10, mode: 'walking' },
    { de: 'Altstadt', en: 'Center Lucerne', minutes: 8, mode: 'transit' },
    { de: 'Kapellbrücke', en: 'Chapel Bridge', minutes: 12, mode: 'walking' },
  ],
  Hünenberg: [
    { de: 'Bahnhof Zug', en: 'Train Station Zug', minutes: 10, mode: 'transit' },
    { de: 'Hünenberg Dorf', en: 'Hünenberg village', minutes: 4, mode: 'walking' },
    { de: 'Zugersee', en: 'Lake Zug', minutes: 12, mode: 'driving' },
    { de: 'Rotkreuz', en: 'Rotkreuz', minutes: 8, mode: 'transit' },
  ],
  Walchwil: [
    { de: 'Walchwil Bahnhof', en: 'Train Station Walchwil', minutes: 6, mode: 'transit' },
    { de: 'Zugersee', en: 'Lake Zug', minutes: 4, mode: 'walking' },
    { de: 'Zug', en: 'Zug', minutes: 12, mode: 'driving' },
    { de: 'Arth-Goldau', en: 'Arth-Goldau', minutes: 14, mode: 'transit' },
  ],
}

const highlights = {
  de: ['Waschmöglichkeiten', 'Zentrale Lage', 'Gute ÖV Anbindung', 'Anmeldung möglich'],
  en: ['Washing facilities', 'Central location', 'Great connection to public transport', 'Registration possible'],
}

const services = {
  de: ['Zweiwöchentliche Reinigung', 'Komplett möbliert', 'Technischer Support', 'Kurz- oder Langzeit'],
  en: ['Bi-weekly cleaning', 'Fully furnished', 'Technical support', 'Short or long stay'],
}

const equipment = {
  de: ['Geschirrspüler', 'Bügeleisen und Bügelbrett', 'Staubsauger', 'Bettsofa', 'Wifi & TV', 'Komplett ausgestattete Küche'],
  en: ['Dishwasher', 'Iron and ironing board', 'Vacuum cleaner', 'Sofa bed', 'Wifi & TV', 'Fully equipped kitchen'],
}

const rheingasseApartment = {
  en: [
    "Located in the heart of Basel's old town and just a stone’s throw from the legendary Rhine, this furnished serviced apartment offers exceptional living comfort.",
    'The fully equipped kitchen features four induction cooktops and a large refrigerator – perfect for preparing dishes from around the world. A dishwasher ensures that cleanup after a delicious meal is quick and easy.',
    'The cozy living room of this furnished apartment provides ample space for four people to dine comfortably – ideal for hosting friends or family. The comfortable sofa invites you to relax and enjoy a movie night for two. The modern smart TV offers over 250 international channels and is, of course, ready for your personal Netflix or Amazon Prime access.',
    'The business apartment includes a dedicated high-speed internet connection (10 Gbit/s) – fast enough for working from home, streaming, or simply browsing the web. The bedroom is spacious and, thanks to double-glazed windows, a haven of peace and quiet.',
    'Another highlight: each of the six fully furnished 2.5-room serviced apartments comes with its own private washer-dryer tower – allowing you to do laundry at any time, free of charge and without restrictions.',
    'The neighborhood is full of character, with charming bars, small restaurants, and a unique atmosphere. Grocery stores are less than a four-minute walk away, and the nearest tram stop is just two minutes from your doorstep. Those who live here experience Basel at its finest – and are sure to fall under the spell of the city’s beautiful historic old town.',
  ],
  de: [
    'Mitten in der Basler Innenstadt, nur einen Steinwurf vom sagenumwobenen Rhein entfernt, bietet diese möblierte Stadtwohnung höchsten Wohnkomfort.',
    'Die vollständig ausgestattete Küche verfügt über vier Induktionskochfelder und einen grossen Kühlschrank – perfekt, um Gerichte aus aller Welt zu zaubern. Ein Geschirrspüler sorgt dafür, dass der Abwasch nach dem Genuss auf ein Minimum reduziert wird.',
    'Das gemütlich eingerichtete Wohnzimmer dieser möblierten Wohnung bietet ausreichend Platz, damit vier Personen bequem speisen können – ideal für Besuch aus der Heimat. Das bequeme Sofa lädt zu entspannten TV-Abenden zu zweit ein. Der moderne Smart-TV bietet über 250 internationale Kanäle und ist selbstverständlich bereit für deinen persönlichen Netflix- oder Amazon-Prime-Zugang.',
    'Die möblierte Wohnung ist mit einem eigenen Highspeed-Internetzugang (10 Gbit/s) ausgestattet – schnell genug für Homeoffice, Streaming oder entspanntes Surfen. Das Schlafzimmer ist grosszügig geschnitten und dank der doppelverglasten Fenster ein Ort der Ruhe und Erholung.',
    'Ein weiteres Highlight: Jede der 6 möblierten 2.5 Zimmerwohnung verfügt über einen eigenen Waschturm – so kann jederzeit und kostenlos gewaschen werden, ganz ohne Einschränkungen.',
    'Das Quartier ist geprägt von charmanten Bars, kleinen Restaurants und einem ganz besonderen Flair. Einkaufsmöglichkeiten sind in weniger als vier Gehminuten erreichbar, die nächste Tramhaltestelle ist keine zwei Minuten entfernt. Wer hier wohnt, erlebt Basel von seiner schönsten Seite – und wird dem Zauber der historischen Altstadt garantiert verfallen.',
  ],
}

const rheingasseBuilding = {
  en: [
    'Rheingasse is one of Basel’s oldest and most historically significant streets – a place where history meets urban life. As early as the Middle Ages, it served as an important transport and trade route on the right bank of the Rhine and played a key role in the development of Kleinbasel. Today, numerous well-preserved buildings bear witness to the long and rich history of this district, once shaped by craftsmen, merchants, and fishermen.',
    'Rheingasse lies at the heart of the so-called Kleinstadt – the historic center of Kleinbasel. This district, located opposite Grossbasel’s old town, has preserved its unique character over the centuries. The Kleinstadt is not only a charming residential area but also a cultural microcosm that significantly shapes the identity of Basel. Those who live or stroll here experience the city in its most authentic form: close, lively, and rooted in history.',
    'Today, Rheingasse is a popular meeting point for young and old alike. Lined with countless bars, restaurants, and cafés, it is one of the liveliest and most sociable spots in the city. Whether you’re in the mood for a trendy cocktail bar, a traditional Basler pub, or an international restaurant – you’ll find something to suit every taste. Many of these establishments are long-standing institutions, cherished and frequented by locals for years. In summer, terraces and peaceful courtyards bring the street to life, while in winter, warm lights and a festive atmosphere create a special charm of their own.',
    'Beyond its vibrant culinary scene, Rheingasse also stands out thanks to its central location. Within a few minutes’ walk, you can reach the Mittlere Brücke, the city center of Grossbasel, various museums, and the exhibition grounds. Tram stops, shops, small boutiques, and cozy cafés are just around the corner. Despite its urban vibe, the street remains intimate and charming – a slice of the old town that has retained its village-like character without sacrificing modern comforts.',
    'Those who live or spend time here can truly feel the heartbeat of the city – surrounded by centuries-old walls, with views of the Rhine and accompanied by the rhythm of urban life.',
  ],
  de: [
    'Die Rheingasse ist eine der ältesten und geschichtsträchtigsten Strassen Basels – ein Ort, an dem Historie auf urbanes Leben trifft. Bereits im Mittelalter war sie ein bedeutender Verkehrs- und Handelsweg auf dem rechten Rheinufer und spielte eine zentrale Rolle in der Entwicklung des Kleinbasels. Heute zeugen zahlreiche gut erhaltene Gebäude von der langen Geschichte dieses Quartiers, das einst von Handwerkern, Kaufleuten und Fischern geprägt wurde.',
    'Die Rheingasse befindet sich im Herzen der sogenannten Kleinstadt – dem historischen Zentrum des Kleinbasels. Dieser Stadtteil, gegenüber der Grossbasler Altstadt gelegen, hat sich über die Jahrhunderte hinweg seinen ganz eigenen Charakter bewahrt. Die Kleinstadt ist nicht nur ein charmantes Wohnviertel, sondern auch ein kultureller Mikrokosmos, der Basel entscheidend mitprägt. Wer hier lebt oder flaniert, erlebt die Stadt auf authentische Weise: nahbar, lebendig und geschichtsbewusst.',
    'Heute ist die Rheingasse ein beliebter Treffpunkt für Jung und Alt. Zahlreiche Bars, Restaurants und Cafés säumen die Strasse und machen sie zu einem der geselligsten Orte der Stadt. Ob trendige Cocktailbar, traditionelles Basler Beizli oder internationales Restaurant – hier findet jeder etwas nach seinem Geschmack. Viele dieser Lokale sind feste Institutionen und werden von den Baslerinnen und Baslern seit Jahren geschätzt und geliebt. Im Sommer beleben Terrassen und lauschige Innenhöfe die Gasse, während im Winter warme Lichter und festliche Stimmung für eine besondere Atmosphäre sorgen.',
    'Neben dem reichen gastronomischen Angebot punktet die Rheingasse auch mit ihrer zentralen Lage. In wenigen Gehminuten erreicht man die Mittlere Brücke, das Grossbasler Stadtzentrum, diverse Museen und das Messegelände. Tramhaltestellen, Einkaufsmöglichkeiten, kleine Boutiquen sowie gemütliche Cafés befinden sich direkt um die Ecke. Trotz ihrer Urbanität bleibt die Gasse überschaubar und charmant – ein Stück Altstadt, das sich seinen dörflichen Charakter bewahrt hat, ohne auf modernen Komfort zu verzichten.',
    'Wer hier unterwegs ist oder wohnt, spürt den Puls der Stadt – eingebettet in jahrhundertealte Mauern, mit Blick auf den Rhein und begleitet vom Klang des urbanen Lebens.',
  ],
}

const rheingasseLocation = {
  en: [
    'Basel - the city of museums',
    'With more than 40 museums, Basel can promptly be defined a city of culture. The Kunstmuseum Basel, which was built in 1936 and now houses the oldest public art collection in the world, certainly deserves a mention. Not into art? Relax! Basel has much more to offer. How about a visit to St. Jakobspark, home of the FC Basel football club? With uncanny regularity, FC Basel makes a name for itself as the super-star hotbed par excellence. For example, Liverpool player Mo Salah or Barça legend Ivan Rakitic scored their first Champions League goals on the turf of the “Joggeli”. But it is not only football fans that get their money’s worth in Basel. With its exhibition centre, the city offers the perfect infrastructure for many event organisers. More than 25 trade and public exhibitions are held here every year. Among them - the world’s most important art fair: Art Basel. And if you still haven’t had enough, you shouldn’t miss a visit to the Basel Carnival. During the so-called “three most beautiful days of the year”, jugglers and other funny characters transform Basel’s city centre into a colourful madhouse.',
    'In addition to leisure activities, Basel has always been an important commercial and financial centre. The founding of the university on the Rhine bend back in 1460 had a cultural influence on its development, attracting famous scholars, such as Paracelsus, the physician we should thank for many of the principles of modern medicine, or the mathematician Daniel Bernoulli, whose theories still shape hydraulics and aerodynamics today. Due to its good trade connections across the river Rhine, Basel was already an important transhipment point for silk weaving in its early years. Over time, the industry sector switched to the pharmaceutical and chemical groups that shape today’s economic activity in Basel. The city is considered a leading centre in both sectors and has been home to Switzerland’s two leading pharmaceutical companies, Hofmann-La Roche and Novartis, since their foundation. In 2019, Basel was ranked among the ten cities with the highest quality of life in the world, along with other two Swiss cities - Geneva and Zurich.',
    'Time to come over and discover the city on the Rhine.',
  ],
  de: [
    'Basel – die Stadt der Museen',
    'Mit seinen mehr als 40 Museen kann Basel ohne zu zögern als Kulturstadt bezeichnet werden. Hervorzuheben ist sicherlich das Kunstmuseum in Basel, welches 1936 erbaut wurde und mittlerweile die älteste öffentliche Kunstsammlung der Welt beherbergt. Du fährst nicht auf Kunst ab? Easygoing! Basel hat noch viel mehr zu bieten. Wie wärs mit einem Besuch im St. Jakobspark beim heimischen Fussballclub dem FC Basel. Mit einer unheimlichen Regelmässigkeit profiliert sich der FC Basel als die Super-Star-Schmiede schlechthin. So hat Liverpool-Star Mo Salah oder Barca Legende Ivan Rakitic auf dem Rasen des „Joggeli“ ihre ersten Champions League Tore geschossen. Doch nicht nur Fussballfans kommen in Basel auf ihre Kosten. Mit dem Messezentrum bietet die Stadt für viele Veranstalter die perfekte Infrastruktur. So gastieren jährlich über 25 Fach- und Publikumsmessen auf dem Gelände. Darunter die wichtigste Kunstmesse der Welt: die Art Basel. Wer dann noch nicht genug hat, sollte einen Besuch an der Basler Fasnacht nicht verpassen. Während den sogenannten «drei schönsten Tage im Jahr» verwandeln Gaukler und sonstige lustige Gestalten die Basler Innenstadt zu einem kunterbunten Tollhaus.',
    'Nebst Freizeitaktivitäten galt Basel schon immer auch als wichtiges Handels- und Finanzzentrum. Prägend für die Entwicklung war die Gründung der Universität 1460, sie lockte viele bekannte Gelehrte wie den Mediziner Paracelsus auf welchem viele Grundsätze der heutigen Medizin aufbauen oder den Mathematiker Daniel Bernoulli wessen Theorien die Hydraulik und Aerodynamik bis heute prägt, in die Stadt am Rheinknie. Aufgrund ihrer guten Handelsanbindungen über den Rhein war Basel bereits in frühen Jahren ein wichtiger Umschlagplatz für die Seidenweberei. Aus dieser Industrie entwickelte sich im Laufe der Zeit die Pharma- und Chemiekonzerne, welche das heutige wirtschaftliche Geschehen in Basel prägen. Die Stadt gilt als führendes Zentrum in dieser Branche und bietet den beiden führenden Schweizer Pharmakonzernen Hofmann-La Roche und Novartis seit deren Gründung ein Zuhause. Im Jahr 2019 wurde Basel nebst den beiden Schweizer Städten Genf und Zürich zu den zehn Städten mit der weltweit höchsten Lebensqualität gewertet.',
    'Höchste Zeit die Stadt am Rhein zu entdecken.',
  ],
}

function roomsLabel(rooms: number) {
  return Number.isInteger(rooms) ? String(rooms) : rooms.toFixed(1)
}

function bedCount(rooms: number) {
  if (rooms >= 5) return 3
  if (rooms >= 3) return 2
  return 1
}

function cityLabel(city: string, english: boolean) {
  if (!english) return city
  if (city === 'Zürich') return 'Zurich'
  if (city === 'Luzern') return 'Lucerne'
  return city
}

function splitAddress(address: string, english: boolean) {
  const street = address.split(',')[0]?.trim() || address
  const known = inquiryProperties.find((item) => item.toLowerCase().startsWith(street.toLowerCase()))
  const place = known?.split(',').slice(1).join(',').trim() ?? address.split(',').slice(1).join(',').trim()
  const localPlace = english ? place.replace('Zürich', 'Zurich').replace('Luzern', 'Lucerne') : place
  return { street, place: localPlace }
}

export type DetailLocation = {
  label: string
  minutes: number
  mode: TravelMode
}

export type ApartmentDetail = {
  city: string
  headline: string
  street: string
  place: string
  beds: string
  area: string
  priceLabel: string
  price: string
  highlightsTitle: string
  locationsTitle: string
  highlights: string[]
  locations: DetailLocation[]
  sections: { title: string; paragraphs: string[] }[]
  servicesTitle: string
  equipmentTitle: string
  services: string[]
  equipment: string[]
  enquire: string
  photoAlt: string
  floorPlanLabel: string
  mapLabel: string
}

export function apartmentDetail(apartment: Apartment, language: DetailLanguage): ApartmentDetail {
  const english = language === 'en'
  const copy = english ? 'en' : 'de'
  const city = cityLabel(apartment.city, english)
  const rooms = roomsLabel(apartment.rooms)
  const beds = bedCount(apartment.rooms)
  const walk = stationWalk[apartment.city] ?? 8
  const { street, place } = splitAddress(apartment.address, english)
  const places = (nearby[apartment.city] ?? nearby.Basel).map((item) => ({
    label: english ? item.en : item.de,
    minutes: item.minutes,
    mode: item.mode,
  }))
  const rheingasse = street.toLowerCase().startsWith('rheingasse')

  const bedText = english
    ? beds === 1 ? '1 Double bed' : `${beds} Double beds`
    : beds === 1 ? '1 Doppelbett' : `${beds} Doppelbetten`

  const headline = english
    ? `${rooms} room apartment – modern living in the heart of ${city}`
    : `${rooms} Zimmerwohnung – modernes Wohnen im Herzen von ${city}`

  const apartmentParagraphs = rheingasse
    ? rheingasseApartment[copy]
    : english
    ? [
        `Just ${walk} minutes from the main station in ${city}. You step outside, walk a few streets, and the day is already underway: cafés, shops, and the ordinary rhythm of the city sit close to the door. This furnished ${rooms}-room apartment gives you ${apartment.area} m² that are ready on the first night.`,
        `The apartment is set up for a real stay. A double bed, fresh linens, a kitchen you can cook in, and high-speed internet from day one. A bi-weekly clean is included, so the place stays comfortable while you get on with work and with ${city}.`,
        `Mornings start with coffee in the kitchen. Evenings are simple: dim the lights, put something on the Smart TV, and close the door on the day. Parking can be arranged on request, and registration is possible if you are staying longer.`,
      ]
    : [
        `Nur ${walk} Minuten vom Hauptbahnhof in ${city}. Du gehst vor die Tür, läufst ein paar Strassen und bist mitten im Tag: Cafés, Läden und der ganz normale Rhythmus der Stadt liegen nah. Dieses möblierte ${rooms}-Zimmer-Apartment bietet ${apartment.area} m², die von der ersten Nacht an bereit sind.`,
        `Die Wohnung ist für einen richtigen Aufenthalt eingerichtet. Doppelbett, frische Wäsche, eine Küche zum Kochen und Highspeed-Internet ab dem ersten Tag. Die zweiwöchentliche Reinigung ist inklusive, damit du dich auf die Arbeit und auf ${city} konzentrieren kannst.`,
        `Der Morgen beginnt mit Kaffee in der Küche. Der Abend ist unkompliziert: Licht dimmen, etwas auf dem Smart TV laufen lassen und die Tür hinter dem Tag schliessen. Ein Parkplatz ist auf Anfrage möglich, eine Anmeldung ebenfalls, wenn du länger bleibst.`,
      ]

  const buildingParagraphs = rheingasse
    ? rheingasseBuilding[copy]
    : english
    ? [
        `${street} keeps the practical things simple. You arrive and the apartment is already furnished, down to the pans, the towels and the vacuum cleaner. Access is straightforward, and a parking space can be requested if you are coming by car.`,
        `Laundry, storage and a fully equipped kitchen sit in the apartment itself. The building is a calm base, with ${city} immediately outside the door.`,
      ]
    : [
        `${street} hält die praktischen Dinge einfach. Du kommst an und das Apartment ist bereits eingerichtet, bis zu den Pfannen, den Handtüchern und dem Staubsauger. Der Zugang ist unkompliziert, und ein Parkplatz kann angefragt werden, wenn du mit dem Auto kommst.`,
        `Waschmaschine, Stauraum und eine voll ausgestattete Küche gehören zur Wohnung. Das Gebäude ist eine ruhige Basis, und ${city} beginnt direkt vor der Tür.`,
      ]

  const locationParagraphs = rheingasse
    ? rheingasseLocation[copy]
    : english
    ? [
        `${city} is easy to live in from this address. The station is a short walk, public transport reaches the rest of the city, and everyday errands stay close. A serviced apartment here is a furnished home with a central spot, rather than a room you have to organise yourself.`,
        `${street}${place ? `, ${place}` : ''} puts you near the places you will actually use, from the station to the streets around the building.`,
      ]
    : [
        `${city} lässt sich von dieser Adresse aus gut leben. Der Bahnhof ist ein kurzer Weg, der öffentliche Verkehr bringt dich in den Rest der Stadt, und der Alltag bleibt in der Nähe. Ein Serviced Apartment hier ist ein möbliertes Zuhause an einem zentralen Ort, keine Wohnung, die du erst selbst einrichten musst.`,
        `${street}${place ? `, ${place}` : ''} liegt nah an den Orten, die du wirklich brauchst: am Bahnhof und an den Strassen rund ums Haus.`,
      ]

  return {
    city,
    headline,
    street,
    place,
    beds: bedText,
    area: `${apartment.area} m²`,
    priceLabel: english ? 'Price class' : 'Preisklasse',
    price: apartment.price,
    highlightsTitle: 'Highlights',
    locationsTitle: english ? 'Locations' : 'Standorte',
    highlights: highlights[copy],
    locations: places,
    sections: [
      { title: 'Apartment', paragraphs: apartmentParagraphs },
      { title: 'Building', paragraphs: buildingParagraphs },
      { title: 'Location', paragraphs: locationParagraphs },
    ],
    servicesTitle: english ? 'Services included' : 'Services inbegriffen',
    equipmentTitle: english ? 'Furniture' : 'Ausstattung',
    services: services[copy],
    equipment: equipment[copy],
    enquire: english ? 'Enquire now' : 'Jetzt anfragen',
    photoAlt: english ? `Living space at ${street}` : `Wohnraum an der ${street}`,
    floorPlanLabel: english ? `Floor plan, ${street}` : `Grundriss, ${street}`,
    mapLabel: english ? `Map showing the apartment in ${city}` : `Karte mit der Lage des Apartments in ${city}`,
  }
}
