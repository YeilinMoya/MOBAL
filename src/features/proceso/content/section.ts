import type { Lang } from '@/shared/i18n/lang'

export const PROCESS_COPY: Record<
  Lang,
  { aria: string; label: string; title: string; description: string }
> = {
  es: {
    aria: 'Proceso de trabajo',
    label: 'Proceso',
    title: 'Así trabajamos.',
    description: 'Cuatro pasos claros. En cada uno sabes qué hacemos y qué recibes.',
  },
  en: {
    aria: 'How we work',
    label: 'Process',
    title: 'This is how we work.',
    description: 'Four clear steps. At every one, you know what we do and what you get.',
  },
}
