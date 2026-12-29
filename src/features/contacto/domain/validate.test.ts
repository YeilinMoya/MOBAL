import { describe, expect, it } from 'vitest'
import { validateContact } from './validate'

const valid = {
  name: 'Ana',
  email: 'ana@ejemplo.com',
  company: '',
  interest: 'web' as const,
  message: 'Quiero una página para mi negocio.',
}

describe('validateContact', () => {
  it('acepta un formulario completo', () => {
    expect(validateContact(valid)).toEqual({})
  })

  it('marca los campos inválidos', () => {
    const errors = validateContact({ ...valid, name: ' ', email: 'ana@', message: 'corto' })
    expect(errors).toEqual({ name: true, email: true, message: true })
  })
})
