import type { Lang } from '@/shared/i18n/lang'

export const SITE_META: Record<Lang, { title: string; description: string }> = {
  es: {
    title: 'MOBAL — Estudio de soluciones digitales',
    description:
      'MOBAL es un estudio de desarrollo tecnológico: sitios, aplicaciones web, software a medida y automatizaciones para negocios que quieren resolver problemas reales.',
  },
  en: {
    title: 'MOBAL — Digital solutions studio',
    description:
      'MOBAL is a software studio: websites, web applications, custom software and automations for businesses that want to solve real problems.',
  },
}
