import { describe, expect, it } from 'vitest'
import { DEFAULT_PLAN } from '@/features/cotizador/content/plan'
import { planReference, quoteRequest } from './quote'

describe('cotización', () => {
  it('genera una referencia estable', () => {
    expect(planReference(DEFAULT_PLAN)).toBe(planReference({ ...DEFAULT_PLAN }))
    expect(planReference(DEFAULT_PLAN)).toMatch(/^MBL-3AP-\d{3}$/)
  })

  it('incluye la referencia en el asunto y el cuerpo', () => {
    const quote = quoteRequest(DEFAULT_PLAN, 'es')
    expect(quote.subject).toContain(planReference(DEFAULT_PLAN))
    expect(quote.whatsapp).toContain(planReference(DEFAULT_PLAN))
    expect(quote.email).toContain(planReference(DEFAULT_PLAN))
  })
})
