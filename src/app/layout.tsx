import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google'
import { LanguageProvider } from '@/shared/i18n/language-context'
import { SITE_META } from '@/shared/config/site'
import { LANG_COOKIE, isLang, type Lang } from '@/shared/i18n/lang'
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

async function requestLang(): Promise<Lang> {
  const cookieStore = await cookies()
  const cookieLang = cookieStore.get(LANG_COOKIE)?.value
  return isLang(cookieLang) ? cookieLang : 'es'
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await requestLang()
  const { title, description } = SITE_META[lang]

  return {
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
      locale: lang === 'en' ? 'en_US' : 'es_ES',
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
}

export const viewport: Viewport = {
  themeColor: '#3b5c8a',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const lang = await requestLang()

  return (
    <html
      lang={lang}
      className={`${bricolage.variable} ${dmSans.variable} bg-background`}
    >
      <body className="antialiased">
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
