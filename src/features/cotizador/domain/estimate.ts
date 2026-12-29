import { PLAN_DATA } from '@/features/cotizador/content/plan'
import type { ComplexityId, PlanEstimate, PlanState } from '@/features/cotizador/domain/types'
import type { Lang } from '@/shared/i18n/lang'

export function estimatePlan(plan: PlanState): PlanEstimate {
  const base = PLAN_DATA.es.projectTypes.find((type) => type.id === plan.type) ?? PLAN_DATA.es.projectTypes[0]
  const modules = PLAN_DATA.es.modules.filter((module) => plan.modules.includes(module.id))

  const weeks: [number, number] = [
    base.weeks[0] + modules.reduce((sum, module) => sum + module.weeks[0], 0),
    base.weeks[1] + modules.reduce((sum, module) => sum + module.weeks[1], 0),
  ]

  const score = modules.length + (base.id === 'software' ? 2 : base.id === 'app' ? 1 : 0)
  const complexity: ComplexityId = score <= 2 ? 'low' : score <= 5 ? 'medium' : 'high'

  return { weeks, complexity, moduleCount: modules.length }
}

export function complexityLabel(complexity: ComplexityId, lang: Lang = 'es'): string {
  return PLAN_DATA[lang].complexity[complexity]
}
