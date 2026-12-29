'use client'

import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { WhatsAppIcon } from '@/shared/ui/whatsapp-icon'
import { useLanguage } from '@/shared/i18n/language-context'
import { MobalDisplayWordmark } from '@/shared/ui/logo'
import { CONTACT_EMAIL, CONTACT_WHATSAPP_DISPLAY, whatsappHref } from '@/shared/config/contact'
import { FOOTER_COPY } from '@/shared/layout/content/footer'

export function SiteFooter() {
  const { lang } = useLanguage()
  const copy = FOOTER_COPY[lang]

  return (
    <footer className="overflow-hidden bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex rounded-full border-2 border-background/30 px-3.5 py-1.5 text-xs font-semibold text-sun">
              {copy.badge}
            </span>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-balance text-background">
              {copy.title}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#cotizador"
              className="inline-flex h-12 items-center rounded-2xl border-2 border-background/40 px-5 text-sm font-semibold text-background transition-colors hover:border-background hover:bg-background/10 focus-visible:ring-2 focus-visible:ring-sun focus-visible:outline-none"
            >
              {copy.quoteCta}
            </a>
            <a
              href={whatsappHref(copy.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-2xl bg-sun px-5 text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-sun focus-visible:ring-offset-2 focus-visible:ring-offset-foreground focus-visible:outline-none"
            >
              <WhatsAppIcon className="size-5 shrink-0" />
              WhatsApp {CONTACT_WHATSAPP_DISPLAY}
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex h-12 items-center gap-2 rounded-2xl border-2 border-background/40 px-5 text-sm font-semibold text-background transition-colors hover:border-background hover:bg-background/10 focus-visible:ring-2 focus-visible:ring-sun focus-visible:outline-none"
            >
              <Mail aria-hidden className="size-4" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <MobalDisplayWordmark className="mt-14 text-[clamp(5rem,22vw,19rem)] text-background" />

        <div className="mt-8 flex flex-col gap-4 border-t-2 border-background/15 pt-6 text-sm text-background/60 md:flex-row md:items-center md:justify-between">
          <p>{copy.tagline}</p>
          <nav aria-label={copy.navLabel} className="flex flex-wrap gap-x-5 gap-y-2">
            {copy.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-semibold transition-colors hover:text-background focus-visible:ring-2 focus-visible:ring-sun/60 focus-visible:outline-none"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-background focus-visible:ring-2 focus-visible:ring-sun/60 focus-visible:outline-none"
          >
            <ArrowUp aria-hidden className="size-3.5" />
            {copy.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
