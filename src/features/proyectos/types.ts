export type ProjectCategory = 'web' | 'app' | 'software'
export type ProjectPreviewKind = 'sales' | 'reservations' | 'services' | 'flow'

export type Project = {
  id: string
  name: string
  category: ProjectCategory
  sector: string
  year: string
  title: string
  summary: string
  challenge: string
  solution: string
  outcome: string[]
  features: string[]
  stack: string[]
  preview: ProjectPreviewKind
  url?: string
  privateAccess?: boolean
}
