export function Chevron({ size = 12, strokeWidth = 1.6 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={Math.round(size * 0.57)} viewBox="0 0 12.357 7.012" aria-hidden="true">
      <path d="m1.179 1.179 5 5 5-5" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Arrow({
  direction,
  size = 18,
  strokeWidth = 1.6,
}: {
  direction: 'left' | 'right'
  size?: number
  strokeWidth?: number
}) {
  const d = direction === 'left' ? 'M15 5 9 12l6 7' : 'M9 5l6 7-6 7'
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
