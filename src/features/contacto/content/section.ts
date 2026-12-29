import type { Lang } from '@/shared/i18n/lang'

export type ContactCopy = {
  sectionAria: string
  label: string
  title: string
  description: string
  whatsappLabel: string
  emailLabel: string
  directMessage: string
  tellTitle: string
  tellText: string
  receiveTitle: string
  receiveText: string
  formTitle: string
  requiredNote: string
  fieldName: string
  fieldEmail: string
  fieldCompany: string
  fieldInterest: string
  fieldMessage: string
  phName: string
  phEmail: string
  phCompany: string
  phMessage: string
  unsure: string
  errors: { name: string; email: string; message: string }
  messageHint: string
  attachTitle: string
  pieceOne: string
  pieceMany: string
  weeksUnit: string
  attachNote: string
  reviewNote: string
  prepareCta: string
  readyTitle: string
  readyHint: string
  sendWhatsapp: string
  openMail: string
  copied: string
  copySummary: string
  sendHelp: (whatsapp: string, email: string) => string
  copyError: string
  defaultMessage: string
  brief: {
    greeting: string
    about: string
    idea: string
    name: string
    company: string
    email: string
    projectType: string
    quoteHeader: string
    sentFrom: string
  }
  subjectQuote: string
  subjectProject: string
}

export const CONTACT_COPY: Record<Lang, ContactCopy> = {
  es: {
    sectionAria: 'Contacto',
    label: 'Contacto',
    title: '¿Hablamos de tu proyecto?',
    description: 'Cuéntanos en pocas líneas. Te respondemos en menos de 48 horas hábiles.',
    whatsappLabel: 'WhatsApp directo',
    emailLabel: 'Correo directo',
    directMessage: 'Hola MOBAL, quiero conversar sobre un proyecto.',
    tellTitle: 'Qué contar',
    tellText: 'El problema, cómo lo resuelves hoy y qué herramientas usas.',
    receiveTitle: 'Qué recibes',
    receiveText: 'Una lectura honesta de tu caso y próximos pasos concretos.',
    formTitle: 'Prepara tu mensaje',
    requiredNote: '* obligatorio',
    fieldName: 'Nombre *',
    fieldEmail: 'Correo *',
    fieldCompany: 'Empresa o emprendimiento',
    fieldInterest: 'Tipo de proyecto',
    fieldMessage: 'Cuéntanos tu idea *',
    phName: 'Tu nombre',
    phEmail: 'nombre@empresa.com',
    phCompany: 'Opcional',
    phMessage: '¿Qué problema quieres resolver? ¿Cómo lo haces hoy?',
    unsure: 'Aún no lo sé',
    errors: {
      name: 'Escribe tu nombre.',
      email: 'Escribe un correo válido, por ejemplo nombre@empresa.com.',
      message: 'Cuéntanos un poco más: al menos 10 caracteres.',
    },
    messageHint: 'Con tres o cuatro líneas alcanza.',
    attachTitle: 'Adjuntar mi cotización',
    pieceOne: 'pieza',
    pieceMany: 'piezas',
    weeksUnit: 'semanas',
    attachNote: 'Puedes cambiarla en el cotizador.',
    reviewNote: 'Revisas el mensaje antes de enviarlo.',
    prepareCta: 'Preparar mensaje',
    readyTitle: 'Tu mensaje está listo',
    readyHint: 'Revísalo y envíalo',
    sendWhatsapp: 'Enviar por WhatsApp',
    openMail: 'Abrir en mi correo',
    copied: 'Copiado',
    copySummary: 'Copiar resumen',
    sendHelp: (whatsapp, email) =>
      `WhatsApp abre el chat con el mensaje listo para ${whatsapp}. El correo se abre en tu app de mail hacia ${email}.`,
    copyError: 'No se pudo copiar. Selecciona el texto y cópialo manualmente.',
    defaultMessage: 'Armé mi cotización en el sitio y me gustaría conversar sobre el proyecto.',
    brief: {
      greeting: 'Hola MOBAL,',
      about: 'Mis datos',
      idea: 'Mi idea',
      name: 'Nombre',
      company: 'Empresa',
      email: 'Correo',
      projectType: 'Tipo de proyecto',
      quoteHeader: 'Cotización preliminar',
      sentFrom: '— Enviado desde el sitio de MOBAL',
    },
    subjectQuote: 'Cotización',
    subjectProject: 'Proyecto',
  },
  en: {
    sectionAria: 'Contact',
    label: 'Contact',
    title: 'Shall we talk about your project?',
    description: 'Tell us in a few lines. We reply within 48 business hours.',
    whatsappLabel: 'Direct WhatsApp',
    emailLabel: 'Direct email',
    directMessage: 'Hi MOBAL, I would like to talk about a project.',
    tellTitle: 'What to share',
    tellText: 'The problem, how you handle it today and which tools you use.',
    receiveTitle: 'What you get',
    receiveText: 'An honest read of your case and concrete next steps.',
    formTitle: 'Prepare your message',
    requiredNote: '* required',
    fieldName: 'Name *',
    fieldEmail: 'Email *',
    fieldCompany: 'Company or venture',
    fieldInterest: 'Project type',
    fieldMessage: 'Tell us about your idea *',
    phName: 'Your name',
    phEmail: 'name@company.com',
    phCompany: 'Optional',
    phMessage: 'What problem do you want to solve? How do you do it today?',
    unsure: "I don't know yet",
    errors: {
      name: 'Please enter your name.',
      email: 'Enter a valid email, for example name@company.com.',
      message: 'Tell us a bit more: at least 10 characters.',
    },
    messageHint: 'Three or four lines is enough.',
    attachTitle: 'Attach my quote',
    pieceOne: 'item',
    pieceMany: 'items',
    weeksUnit: 'weeks',
    attachNote: 'You can change it in the estimator.',
    reviewNote: 'You review the message before sending it.',
    prepareCta: 'Prepare message',
    readyTitle: 'Your message is ready',
    readyHint: 'Review it and send',
    sendWhatsapp: 'Send via WhatsApp',
    openMail: 'Open in my email',
    copied: 'Copied',
    copySummary: 'Copy summary',
    sendHelp: (whatsapp, email) =>
      `WhatsApp opens the chat with the message ready to send to ${whatsapp}. Email opens in your mail app addressed to ${email}.`,
    copyError: "Couldn't copy. Select the text and copy it manually.",
    defaultMessage: 'I built my quote on the site and I would like to talk about the project.',
    brief: {
      greeting: 'Hi MOBAL,',
      about: 'About me',
      idea: 'My idea',
      name: 'Name',
      company: 'Company',
      email: 'Email',
      projectType: 'Project type',
      quoteHeader: 'Preliminary quote',
      sentFrom: '— Sent from the MOBAL website',
    },
    subjectQuote: 'Quote',
    subjectProject: 'Project',
  },
}
