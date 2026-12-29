import type { FormErrors, FormState } from '@/features/contacto/types'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(form: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!form.name.trim()) errors.name = true
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = true
  if (form.message.trim().length < 10) errors.message = true
  return errors
}
