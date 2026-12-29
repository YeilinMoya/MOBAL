import type { Lang } from '@/shared/i18n/lang'

export type HeroCopy = {
  pill: string
  titleBefore: string
  titleHighlight: string
  titleAfter: string
  intro: string
  ctaQuote: string
  ctaProjects: string
  note: string
  pills: string[]
}

export const HERO_COPY: Record<Lang, HeroCopy> = {
  es: {
    pill: 'MOBAL · Estudio de soluciones digitales',
    titleBefore: 'Hacemos que tu idea ',
    titleHighlight: 'funcione',
    titleAfter: '.',
    intro:
      'Sitios, aplicaciones y automatizaciones hechas a tu medida. Diseñamos, programamos y lanzamos.',
    ctaQuote: 'Cotiza tu proyecto',
    ctaProjects: 'Ver proyectos',
    note: 'Respuesta en menos de 48 h · Sin compromiso.',
    pills: ['Web', 'Apps', 'Software a medida', 'Automatización'],
  },
  en: {
    pill: 'MOBAL · Digital solutions studio',
    titleBefore: 'We make your idea ',
    titleHighlight: 'work',
    titleAfter: '.',
    intro:
      'Websites, applications and automations built around you. We design, engineer and launch.',
    ctaQuote: 'Quote your project',
    ctaProjects: 'See projects',
    note: 'Reply within 48 h · No commitment.',
    pills: ['Web', 'Apps', 'Custom software', 'Automation'],
  },
}
