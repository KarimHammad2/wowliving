import Image from 'next/image'

const pins = [
  [38, 42],
  [58, 36],
  [66, 50],
  [48, 58],
  [62, 64],
  [34, 70],
]

export function ApartmentMap({ city = 'Basel' }: { city?: string }) {
  return (
    <div className="apartment-map" role="img" aria-label={`Kartenansicht ${city}. Die Markierungen sind Platzhalter und keine verifizierten Wohnungsstandorte.`}>
      <Image src="/images/basel-map-reference.jpg" alt="" fill sizes="(max-width: 800px) 92vw, 36vw" />
      {pins.map(([left, top], index) => (
        <svg aria-hidden="true" className="map-pin" key={index} viewBox="0 0 24 32" style={{ left: `${left}%`, top: `${top}%` }}>
          <path d="M12 1.5c-5.2 0-9.2 4-9.2 9.1 0 6.8 9.2 19.4 9.2 19.4s9.2-12.6 9.2-19.4c0-5.1-4-9.1-9.2-9.1Z" fill="#9B5A74" stroke="#fff" strokeWidth="1.6" />
          <circle cx="12" cy="10.5" r="3.2" fill="#fff" />
        </svg>
      ))}
    </div>
  )
}
