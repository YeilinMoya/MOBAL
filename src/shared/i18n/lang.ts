export type Lang = 'es' | 'en'

export const LANG_COOKIE = 'mobal-lang'

export const LANGUAGES: { id: Lang; label: string; name: string }[] = [
  { id: 'es', label: 'ES', name: 'Español' },
  { id: 'en', label: 'EN', name: 'English' },
]

export function isLang(value: string | undefined): value is Lang {
  return value === 'es' || value === 'en'
}
