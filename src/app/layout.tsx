import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google'
import { LanguageProvider } from '@/shared/i18n/language-context'
import { SITE_META } from '@/shared/config/site'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

const { title, description } = SITE_META.es

export const metadata: Metadata = {
  title,
  description,
  applicationName: 'MOBAL',
  keywords: [
    'desarrollo web',
    'aplicaciones web',
    'software a medida',
    'automatización',
    'estudio digital',
    'web development',
    'custom software',
    'MOBAL',
  ],
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_ES',
    siteName: 'MOBAL',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#3b5c8a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${dmSans.variable} bg-background`}
    >
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
