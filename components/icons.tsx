export function Chevron({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={Math.round(size * 0.57)} viewBox="0 0 12.357 7.012" aria-hidden="true">
      <path d="m1.179 1.179 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Arrow({ direction }: { direction: 'left' | 'right' }) {
  const d = direction === 'left' ? 'M9 2 4 8l5 6' : 'M5 2l5 6-5 6'
  return (
    <svg width="18" height="18" viewBox="0 0 14 16" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
