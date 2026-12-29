import type { Lang } from '@/shared/i18n/lang'

export type ProjectsCopy = {
  aria: string
  label: string
  titleBefore: string
  titleHighlight: string
  titleAfter: string
  description: string
  filterGroup: string
  viewCase: string
  visitSite: string
  visitPrivate: string
  footnote: string
  closeCase: string
  challenge: string
  solution: string
  outcome: string
  features: string
  stack: string
}

export const PROJECTS_COPY: Record<Lang, ProjectsCopy> = {
  es: {
    aria: 'Proyectos',
    label: 'Proyectos',
    titleBefore: 'Cosas que ya he ',
    titleHighlight: 'construido',
    titleAfter: '.',
    description: 'Abre cualquier caso y mira la demo.',
    filterGroup: 'Filtrar proyectos por tipo de solución',
    viewCase: 'Ver caso',
    visitSite: 'Ver sitio',
    visitPrivate: 'Ver sitio (acceso privado)',
    footnote: 'Las miniaturas son ilustrativas y usan datos de ejemplo.',
    closeCase: 'Cerrar caso',
    challenge: 'El reto',
    solution: 'La solución',
    outcome: 'Qué resuelve',
    features: 'Piezas clave',
    stack: 'Tecnología',
  },
  en: {
    aria: 'Projects',
    label: 'Projects',
    titleBefore: 'Things I have already ',
    titleHighlight: 'built',
    titleAfter: '.',
    description: 'Open any case and see the demo.',
    filterGroup: 'Filter projects by type of solution',
    viewCase: 'View case',
    visitSite: 'Visit site',
    visitPrivate: 'Visit site (private access)',
    footnote: 'Thumbnails are illustrative and use sample data.',
    closeCase: 'Close case',
    challenge: 'The challenge',
    solution: 'The solution',
    outcome: 'What it solves',
    features: 'Key pieces',
    stack: 'Technology',
  },
}
