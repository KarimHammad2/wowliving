import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { LocaleProvider } from '@/components/locale-provider'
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
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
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
        <LocaleProvider>{children}</LocaleProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
