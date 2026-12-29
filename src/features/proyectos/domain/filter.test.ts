import { describe, expect, it } from 'vitest'
import { PROJECTS } from '@/features/proyectos/content/projects'
import { filterProjects } from './filter'

describe('filterProjects', () => {
  const { projects } = PROJECTS.es

  it('devuelve todo con "all"', () => {
    expect(filterProjects(projects, 'all')).toHaveLength(projects.length)
  })

  it('filtra por categoría', () => {
    expect(filterProjects(projects, 'web').map((project) => project.id)).toEqual(['martha'])
  })
})
