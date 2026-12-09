export function CityStatistics() {
  return (
    <div className="city-stats">
      <div className="city-stat">
        <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="18" cy="14" r="5" />
          <circle cx="32" cy="12" r="6" />
          <circle cx="46" cy="15" r="4.5" />
          <path d="M8 40c1-8 6-12 10-12s9 4 10 12M22 40c1-9 6-14 11-14s10 5 11 14M42 40c1-7 4-11 8-11 3 0 6 3 7 11" strokeLinecap="round" />
        </svg>
        <span>Rund 175.000<br />Einwohner</span>
      </div>
      <div className="city-stat">
        <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="16" y="10" width="32" height="22" rx="4" />
          <path d="M22 32v6M42 32v6M14 38h36M24 16h6M34 16h6M24 22h16" strokeLinecap="round" />
          <circle cx="24" cy="38" r="2.2" />
          <circle cx="40" cy="38" r="2.2" />
        </svg>
        <span>Mehr als 10 Tramlinien<br />im Stadtgebiet</span>
      </div>
      <div className="city-stat">
        <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="32" cy="24" r="12" />
          <ellipse cx="32" cy="24" rx="6" ry="12" />
          <path d="M20 24h24M22 18h20M22 30h20" />
          <path d="M44 10c6 2 10 8 10 14" strokeLinecap="round" />
          <path d="M50 8v8h-7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 38c-6-2-10-8-10-14" strokeLinecap="round" />
          <path d="M14 40v-8h7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span>3 Länder treffen in der<br />Region aufeinander</span>
      </div>
    </div>
  )
}
