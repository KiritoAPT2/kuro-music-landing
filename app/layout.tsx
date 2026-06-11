import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'KuroMusic — Música sin límites, sin anuncios',
  description:
    'KuroMusic es un cliente de música open-source para Android. Material You, sin anuncios, offline, letras en vivo, Android Auto y privacidad total.',
  generator: 'v0.app',
  openGraph: {
    title: 'KuroMusic — Música sin límites, sin anuncios',
    description:
      'Cliente de música open-source para Android. Material You, sin anuncios, offline y privacidad total.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`dark ${inter.variable}`}>
      <body className="bg-background font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
