export type ProcessStep = {
  index: string
  title: string
  description: string
  deliverable: string
}

import type { Lang } from '@/shared/i18n/lang'

export const PROCESS_STEPS: Record<Lang, ProcessStep[]> = {
  es: [
    {
      index: '01',
      title: 'Descubrimiento',
      description: 'Escuchamos, preguntamos y ubicamos el problema real.',
      deliverable: 'Alcance y objetivos',
    },
    {
      index: '02',
      title: 'Prototipo',
      description: 'Ves la solución antes de la primera línea de código.',
      deliverable: 'Prototipo navegable',
    },
    {
      index: '03',
      title: 'Construcción',
      description: 'Entregas semanales y avances que puedes probar.',
      deliverable: 'Producto funcionando',
    },
    {
      index: '04',
      title: 'Lanzamiento',
      description: 'Publicamos, capacitamos y afinamos con uso real.',
      deliverable: 'Sistema en producción',
    },
  ],
  en: [
    {
      index: '01',
      title: 'Discovery',
      description: 'We listen, ask questions and locate the real problem.',
      deliverable: 'Scope and goals',
    },
    {
      index: '02',
      title: 'Prototype',
      description: 'You see the solution before the first line of code.',
      deliverable: 'Clickable prototype',
    },
    {
      index: '03',
      title: 'Build',
      description: 'Weekly deliveries and progress you can try.',
      deliverable: 'Working product',
    },
    {
      index: '04',
      title: 'Launch',
      description: 'We ship, train and fine-tune with real usage.',
      deliverable: 'System in production',
    },
  ],
}
