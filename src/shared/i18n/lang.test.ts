import { describe, expect, it } from 'vitest'
import { langFromCookie } from './lang'

describe('langFromCookie', () => {
  it('lee el idioma guardado entre otras cookies', () => {
    expect(langFromCookie('a=1; mobal-lang=en')).toBe('en')
  })

  it('ignora valores que no son un idioma', () => {
    expect(langFromCookie('mobal-lang=fr')).toBeUndefined()
    expect(langFromCookie('')).toBeUndefined()
  })
})
