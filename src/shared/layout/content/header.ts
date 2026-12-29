import type { Lang } from '@/shared/i18n/lang'

export type NavItem = { href: string; label: string }

export type HeaderCopy = {
  skip: string
  home: string
  mainNav: string
  mobileNav: string
  openMenu: string
  closeMenu: string
  cta: string
  nav: NavItem[]
}

export const HEADER_COPY: Record<Lang, HeaderCopy> = {
  es: {
    skip: 'Saltar al contenido',
    home: 'MOBAL, inicio',
    mainNav: 'Navegación principal',
    mobileNav: 'Navegación móvil',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    cta: 'Cotiza tu proyecto',
    nav: [
      { href: '#servicios', label: 'Servicios' },
      { href: '#cotizador', label: 'Cotizador' },
      { href: '#proyectos', label: 'Proyectos' },
      { href: '#proceso', label: 'Proceso' },
      { href: '#contacto', label: 'Contacto' },
    ],
  },
  en: {
    skip: 'Skip to content',
    home: 'MOBAL, home',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    cta: 'Get a quote',
    nav: [
      { href: '#servicios', label: 'Services' },
      { href: '#cotizador', label: 'Estimator' },
      { href: '#proyectos', label: 'Projects' },
      { href: '#proceso', label: 'Process' },
      { href: '#contacto', label: 'Contact' },
    ],
  },
}
