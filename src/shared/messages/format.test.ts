import { describe, expect, it } from 'vitest'
import { formatMessage } from './format'

const message = { intro: 'Hola', sections: [{ title: 'Incluye', lines: ['Panel'], list: true }] }

describe('formatMessage', () => {
  it('usa negrita y viñetas en WhatsApp', () => {
    expect(formatMessage(message, 'whatsapp')).toBe('Hola\n\n*INCLUYE*\n• Panel')
  })

  it('usa títulos subrayados en el correo', () => {
    expect(formatMessage(message, 'email')).toBe('Hola\n\nINCLUYE\n-------\n- Panel')
  })
})
