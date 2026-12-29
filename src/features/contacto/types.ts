import type { ProjectTypeId } from '@/features/cotizador'

export type Interest = ProjectTypeId | 'unsure'

export type FormState = {
  name: string
  email: string
  company: string
  interest: Interest
  message: string
}

export type FormErrors = Partial<Record<'name' | 'email' | 'message', boolean>>

export type Brief = { subject: string; whatsapp: string; email: string }
