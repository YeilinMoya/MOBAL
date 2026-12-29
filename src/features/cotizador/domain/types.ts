import type { Lang } from '@/shared/i18n/lang'

export type ProjectTypeId = 'web' | 'app' | 'software' | 'automation'
export type ModuleLayer = 'interfaz' | 'servicios' | 'datos' | 'externas'
export type ModuleId =
  | 'panel'
  | 'accounts'
  | 'payments'
  | 'crm'
  | 'booking'
  | 'reports'
  | 'integrations'
  | 'notifications'
  | 'multibranch'
export type ProfileId = 'emprendimiento' | 'pyme' | 'empresa' | 'social'
export type ComplexityId = 'low' | 'medium' | 'high'

export type ProjectType = {
  id: ProjectTypeId
  name: string
  description: string
  weeks: [number, number]
  recommended: ModuleId[]
  interfaceLabel: string
}

export type BuilderModule = {
  id: ModuleId
  name: string
  description: string
  weeks: [number, number]
  layer: ModuleLayer
}

export type Profile = {
  id: ProfileId
  name: string
  description: string
  tariff: string
  tariffNote: string
  highlight?: boolean
}

export type PlanData = {
  projectTypes: ProjectType[]
  modules: BuilderModule[]
  profiles: Profile[]
  labels: {
    baseOnly: string
    project: string
    build: string
    forWho: string
    timeline: string
    complexity: string
    week: string
    weeks: string
    quoteIntro: string
    quoteSubject: string
    details: string
    reference: string
  }
  complexity: Record<ComplexityId, string>
}

export type PlanState = {
  type: ProjectTypeId
  modules: ModuleId[]
  profile: ProfileId
}

export type PlanEstimate = {
  weeks: [number, number]
  complexity: ComplexityId
  moduleCount: number
}

export type { Lang }
