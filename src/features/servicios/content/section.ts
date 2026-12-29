import type { Lang } from '@/shared/i18n/lang'

export type ServicesCopy = {
  aria: string
  label: string
  titleBefore: string
  titleHighlight: string
  titleAfter: string
  description: string
  tabsLabel: string
  keyboardHint: string
  demoLabel: string
  demoBadge: string
  techLabel: string
}

export const SERVICES_COPY: Record<Lang, ServicesCopy> = {
  es: {
    aria: 'Servicios',
    label: 'Servicios',
    titleBefore: '¿Qué podemos construir ',
    titleHighlight: 'para ti',
    titleAfter: '?',
    description: 'Toca un servicio y pruébalo. Cada uno trae una demo funcional.',
    tabsLabel: 'Servicios de MOBAL',
    keyboardHint: 'Usa las flechas para cambiar de servicio.',
    demoLabel: 'Demo interactiva',
    demoBadge: 'Pruébala',
    techLabel: 'Tecnología',
  },
  en: {
    aria: 'Services',
    label: 'Services',
    titleBefore: 'What can we build ',
    titleHighlight: 'for you',
    titleAfter: '?',
    description: 'Pick a service and try it. Each one comes with a working demo.',
    tabsLabel: 'MOBAL services',
    keyboardHint: 'Use the arrow keys to switch services.',
    demoLabel: 'Interactive demo',
    demoBadge: 'Try it',
    techLabel: 'Technology',
  },
}
