import type { Lang } from '@/shared/i18n/lang'

export type ManifestoCopy = {
  badge: string
  titleBefore: string
  titleHighlight: string
  titleAfter: string
  principles: { label: string; text: string }[]
}

export const MANIFESTO_COPY: Record<Lang, ManifestoCopy> = {
  es: {
    badge: 'Por qué MOBAL',
    titleBefore: 'Tecnología que ',
    titleHighlight: 'resuelve',
    titleAfter: '. Sin humo.',
    principles: [
      { label: 'Producto primero', text: 'Cada decisión tiene un objetivo de negocio.' },
      { label: 'Sin cajas negras', text: 'Ves el avance y el código es tuyo.' },
      { label: 'Hasta producción', text: 'Entregamos sistemas funcionando, no promesas.' },
    ],
  },
  en: {
    badge: 'Why MOBAL',
    titleBefore: 'Technology that ',
    titleHighlight: 'solves',
    titleAfter: '. No fluff.',
    principles: [
      { label: 'Product first', text: 'Every decision has a business goal.' },
      { label: 'No black boxes', text: 'You see the progress, and the code is yours.' },
      { label: 'All the way to production', text: 'We deliver working systems, not promises.' },
    ],
  },
}
