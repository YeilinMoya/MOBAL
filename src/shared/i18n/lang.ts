export type Lang = 'es' | 'en'

export const LANG_COOKIE = 'mobal-lang'

export const LANGUAGES: { id: Lang; label: string; name: string }[] = [
  { id: 'es', label: 'ES', name: 'Español' },
  { id: 'en', label: 'EN', name: 'English' },
]

export function isLang(value: string | undefined): value is Lang {
  return value === 'es' || value === 'en'
}

export function langFromCookie(cookies: string): Lang | undefined {
  const entry = cookies.split('; ').find((cookie) => cookie.startsWith(`${LANG_COOKIE}=`))
  const value = entry?.slice(LANG_COOKIE.length + 1)
  return isLang(value) ? value : undefined
}
