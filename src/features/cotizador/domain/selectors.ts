import { PLAN_DATA } from '@/features/cotizador/content/plan'
import type {
  BuilderModule,
  ModuleId,
  Profile,
  ProfileId,
  ProjectType,
  ProjectTypeId,
} from '@/features/cotizador/domain/types'
import type { Lang } from '@/shared/i18n/lang'

export function getProjectTypes(lang: Lang = 'es'): ProjectType[] {
  return PLAN_DATA[lang].projectTypes
}

export function getProjectType(id: ProjectTypeId, lang: Lang = 'es'): ProjectType {
  const types = PLAN_DATA[lang].projectTypes
  return types.find((type) => type.id === id) ?? types[0]
}

export function getProfile(id: ProfileId, lang: Lang = 'es'): Profile {
  const profiles = PLAN_DATA[lang].profiles
  return profiles.find((profile) => profile.id === id) ?? profiles[1]
}

export function getModules(ids: ModuleId[], lang: Lang = 'es'): BuilderModule[] {
  return PLAN_DATA[lang].modules.filter((module) => ids.includes(module.id))
}

export function sameModules(a: ModuleId[], b: ModuleId[]) {
  return a.length === b.length && b.every((id) => a.includes(id))
}

export function toggleModule(modules: ModuleId[], id: ModuleId): ModuleId[] {
  return modules.includes(id) ? modules.filter((item) => item !== id) : [...modules, id]
}
