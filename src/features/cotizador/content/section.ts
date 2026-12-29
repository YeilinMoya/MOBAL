import type { Lang } from '@/shared/i18n/lang'

export type BuilderCopy = {
  sectionAria: string
  label: string
  titleBefore: string
  titleHighlight: string
  titleAfter: string
  description: string
  stepA: string
  stepB: string
  stepC: string
  typeLegend: string
  selectedOne: string
  selectedMany: string
  useSuggested: string
  profileHelp: string
  summaryAria: string
  summaryTitle: string
  week: string
  weeks: string
  sendWhatsapp: string
  sendEmail: string
  openForm: string
  sendNote: string
}

export const BUILDER_COPY: Record<Lang, BuilderCopy> = {
  es: {
    sectionAria: 'Cotizador de proyectos',
    label: 'Cotizador',
    titleBefore: 'Arma tu proyecto. ',
    titleHighlight: 'Pide tu cotización.',
    titleAfter: '',
    description: 'Sin listas de precios: cada proyecto se cotiza por su alcance y para quién es.',
    stepA: '¿Qué necesitas?',
    stepB: 'Suma piezas',
    stepC: '¿Para quién es?',
    typeLegend: 'Tipo de proyecto',
    selectedOne: 'elegida',
    selectedMany: 'elegidas',
    useSuggested: 'Usar las piezas sugeridas',
    profileHelp: 'El perfil ajusta la tarifa. ONG y proyectos educativos tienen precio preferente.',
    summaryAria: 'Resumen de tu cotización',
    summaryTitle: 'Tu cotización',
    week: 'semana',
    weeks: 'semanas',
    sendWhatsapp: 'Enviar por WhatsApp',
    sendEmail: 'Enviar por correo',
    openForm: 'O prefiero llenar el formulario',
    sendNote:
      'Se abre WhatsApp o tu correo con la cotización ya escrita. Respondemos en menos de 48 h. Sin compromiso.',
  },
  en: {
    sectionAria: 'Project estimator',
    label: 'Estimator',
    titleBefore: 'Build your project. ',
    titleHighlight: 'Request your quote.',
    titleAfter: '',
    description: 'No price lists: every project is quoted by its scope and who it is for.',
    stepA: 'What do you need?',
    stepB: 'Add building blocks',
    stepC: 'Who is it for?',
    typeLegend: 'Project type',
    selectedOne: 'selected',
    selectedMany: 'selected',
    useSuggested: 'Use the suggested pieces',
    profileHelp:
      'The profile adjusts the rate. Nonprofits and educational projects get a preferred price.',
    summaryAria: 'Your quote summary',
    summaryTitle: 'Your quote',
    week: 'week',
    weeks: 'weeks',
    sendWhatsapp: 'Send via WhatsApp',
    sendEmail: 'Send by email',
    openForm: 'Or fill in the form instead',
    sendNote:
      'Opens WhatsApp or your email app with the quote already written. We reply within 48 hours. No commitment.',
  },
}
