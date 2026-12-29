export const CONTACT_EMAIL = 'yeilinmoyaa@gmail.com'

export const CONTACT_WHATSAPP_NUMBER = '50686164902'
export const CONTACT_WHATSAPP_DISPLAY = '+506 8616 4902'
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}`

export function whatsappHref(text?: string) {
  return text ? `${CONTACT_WHATSAPP_URL}?text=${encodeURIComponent(text)}` : CONTACT_WHATSAPP_URL
}

export function mailtoHref(subject: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`
}
