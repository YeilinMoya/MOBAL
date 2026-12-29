'use client'

import { WhatsAppIcon } from '@/shared/ui/whatsapp-icon'
import { useLanguage } from '@/shared/i18n/language-context'
import { whatsappHref } from '@/shared/config/contact'
import { FLOAT_COPY } from '@/shared/layout/content/whatsapp-float'

export function WhatsAppFloat() {
  const { lang } = useLanguage()
  const copy = FLOAT_COPY[lang]

  return (
    <a
      href={whatsappHref(copy.message)}
      target="_blank"
      rel="noopener noreferrer"
      className="sticker-sm sticker-hover fixed right-4 bottom-4 z-30 inline-flex h-13 items-center gap-2.5 rounded-full bg-foreground px-3.5 text-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:right-6 sm:bottom-6 sm:px-4"
    >
      <WhatsAppIcon className="size-6 shrink-0 text-sun" />
      <span className="hidden text-sm font-bold sm:inline">{copy.label}</span>
      <span className="sr-only sm:hidden">{copy.label}</span>
    </a>
  )
}
