import { describe, expect, it } from 'vitest'
import { sameModules, toggleModule } from './selectors'

describe('piezas', () => {
  it('agrega y quita una pieza', () => {
    expect(toggleModule(['panel'], 'crm')).toEqual(['panel', 'crm'])
    expect(toggleModule(['panel', 'crm'], 'crm')).toEqual(['panel'])
  })

  it('compara sin importar el orden', () => {
    expect(sameModules(['panel', 'crm'], ['crm', 'panel'])).toBe(true)
  })
})
