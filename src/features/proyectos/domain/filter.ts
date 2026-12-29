import type { Project, ProjectCategory } from '@/features/proyectos/types'

export type CategoryFilter = ProjectCategory | 'all'

export function filterProjects(projects: Project[], filter: CategoryFilter): Project[] {
  return filter === 'all' ? projects : projects.filter((project) => project.category === filter)
}
