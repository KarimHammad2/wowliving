import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { LocaleProvider } from '@/components/locale-provider'
import { MobileContact } from '@/components/mobile-contact'
import { WowHeader } from '@/components/wow-header'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'WOW Living | Serviced Apartments in der Schweiz',
    template: '%s | WOW Living',
  },
  description: 'Serviced Apartments von WOW Living: möbliert, flexibel und bereit für dein Leben auf Zeit.',
  generator: 'Built for Wowliving',
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: 'any' },
      { url: '/icon-32.png?v=2', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png?v=2', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png?v=2',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light',
  themeColor: '#9B5A74',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className="bg-background">
      <body className="antialiased font-sans">
        <LocaleProvider>
          <WowHeader />
          {children}
          <MobileContact />
        </LocaleProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
