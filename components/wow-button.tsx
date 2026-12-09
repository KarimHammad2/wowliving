import Link from 'next/link'
import type { ReactNode } from 'react'

export function WowButton({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const external = href.startsWith('tel:')
  if (external) return <a className={`wow-button ${className}`} href={href}>{children}</a>
  return <Link className={`wow-button ${className}`} href={href}>{children}</Link>
}
