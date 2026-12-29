import { describe, expect, it } from 'vitest'
import { estimatePlan } from './estimate'

describe('estimatePlan', () => {
  it('suma las semanas del tipo de proyecto y sus piezas', () => {
    const result = estimatePlan({ type: 'web', modules: ['panel'], profile: 'pyme' })
    expect(result).toEqual({ weeks: [5, 8], complexity: 'low', moduleCount: 1 })
  })

  it('sube la complejidad con más piezas', () => {
    const result = estimatePlan({
      type: 'software',
      modules: ['panel', 'accounts', 'reports', 'integrations'],
      profile: 'empresa',
    })
    expect(result.complexity).toBe('high')
  })
})
