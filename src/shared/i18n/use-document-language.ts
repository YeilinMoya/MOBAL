'use client'

import { useEffect } from 'react'
import { SITE_META } from '@/shared/config/site'
import type { Lang } from '@/shared/i18n/lang'

/** Mantiene el idioma, el título y la descripción de la página al día. */
export function useDocumentLanguage(lang: Lang) {
  useEffect(() => {
    const { title, description } = SITE_META[lang]

    const apply = () => {
      document.documentElement.lang = lang
      if (document.title !== title) document.title = title
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }

    apply()
    // Next vuelve a escribir los metadatos estáticos al cargar; aquí se reaplican.
    const observer = new MutationObserver(apply)
    observer.observe(document.head, { childList: true, subtree: true, characterData: true })
    return () => observer.disconnect()
  }, [lang])
}
