import type { Lang } from '@/shared/i18n/lang'

export type FooterCopy = {
  badge: string
  title: string
  quoteCta: string
  waMessage: string
  tagline: string
  navLabel: string
  backToTop: string
  links: { href: string; label: string }[]
}

export const FOOTER_COPY: Record<Lang, FooterCopy> = {
  es: {
    badge: 'Siguiente paso',
    title: '¿Construimos algo que funcione?',
    quoteCta: 'Cotizar mi proyecto',
    waMessage: 'Hola MOBAL, quiero conversar sobre un proyecto.',
    tagline: '© 2026 MOBAL — Estudio de soluciones digitales',
    navLabel: 'Pie de página',
    backToTop: 'Volver arriba',
    links: [
      { href: '#servicios', label: 'Servicios' },
      { href: '#cotizador', label: 'Cotizador' },
      { href: '#proyectos', label: 'Proyectos' },
      { href: '#proceso', label: 'Proceso' },
      { href: '#contacto', label: 'Contacto' },
    ],
  },
  en: {
    badge: 'Next step',
    title: 'Shall we build something that works?',
    quoteCta: 'Quote my project',
    waMessage: 'Hi MOBAL, I would like to talk about a project.',
    tagline: '© 2026 MOBAL — Digital solutions studio',
    navLabel: 'Footer',
    backToTop: 'Back to top',
    links: [
      { href: '#servicios', label: 'Services' },
      { href: '#cotizador', label: 'Estimator' },
      { href: '#proyectos', label: 'Projects' },
      { href: '#proceso', label: 'Process' },
      { href: '#contacto', label: 'Contact' },
    ],
  },
}
