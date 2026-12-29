'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import { LanguageToggle } from '@/shared/i18n/language-toggle'
import { useLanguage } from '@/shared/i18n/language-context'
import { HEADER_COPY } from '@/shared/layout/content/header'
import { DesktopNav } from '@/shared/layout/desktop-nav'
import { useActiveSection } from '@/shared/layout/hooks/use-active-section'
import { useMobileMenu } from '@/shared/layout/hooks/use-mobile-menu'
import { useScrollProgress } from '@/shared/layout/hooks/use-scroll-progress'
import { MobileMenu } from '@/shared/layout/mobile-menu'
import { MobalIsologo } from '@/shared/ui/logo'

export function SiteHeader() {
  const { lang } = useLanguage()
  const copy = HEADER_COPY[lang]
  const progress = useScrollProgress()
  const active = useActiveSection(copy.nav)
  const menu = useMobileMenu()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-foreground bg-background/95 backdrop-blur-md">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {copy.skip}
      </a>

      <div aria-hidden className="absolute inset-x-0 top-0 h-1">
        <div className="h-full origin-left bg-brand" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 md:px-8">
        <a
          href="#inicio"
          className="group inline-flex items-center rounded-full text-xl text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none md:text-2xl"
          aria-label={copy.home}
        >
          <MobalIsologo markClassName="transition-transform duration-300 group-hover:-rotate-12" />
        </a>

        <DesktopNav label={copy.mainNav} items={copy.nav} active={active} />

        <div className="flex items-center gap-2">
          <LanguageToggle />

          <a
            href="#cotizador"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-brand px-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none lg:inline-flex"
          >
            {copy.cta}
            <ArrowUpRight aria-hidden className="size-4" />
          </a>

          <button
            type="button"
            onClick={menu.toggle}
            aria-expanded={menu.open}
            aria-controls="menu-movil"
            aria-label={menu.open ? copy.closeMenu : copy.openMenu}
            className="inline-flex size-10 items-center justify-center rounded-full border-2 border-foreground text-foreground transition-colors hover:bg-sun focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none md:hidden"
          >
            {menu.open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      {menu.open ? (
        <MobileMenu label={copy.mobileNav} cta={copy.cta} items={copy.nav} onNavigate={menu.close} />
      ) : null}
    </header>
  )
}
