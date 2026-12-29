'use client'

import { estimatePlan } from '@/features/cotizador/domain/estimate'
import { quoteRequest } from '@/features/cotizador/domain/quote'
import {
  getModules,
  getProfile,
  getProjectType,
  sameModules,
  toggleModule,
} from '@/features/cotizador/domain/selectors'
import type { ModuleId, ProfileId, ProjectTypeId } from '@/features/cotizador/domain/types'
import { usePlan } from '@/features/cotizador/hooks/plan-context'
import type { Lang } from '@/shared/i18n/lang'

export function useBuilder(lang: Lang) {
  const { plan, setPlan, sendPlanToContact } = usePlan()
  const type = getProjectType(plan.type, lang)

  return {
    plan,
    type,
    estimate: estimatePlan(plan),
    profile: getProfile(plan.profile, lang),
    selectedModules: getModules(plan.modules, lang),
    isRecommended: sameModules(plan.modules, type.recommended),
    quote: quoteRequest(plan, lang),
    sendPlanToContact,
    chooseType: (id: ProjectTypeId) =>
      setPlan((previous) => ({ ...previous, type: id, modules: getProjectType(id, lang).recommended })),
    toggle: (id: ModuleId) =>
      setPlan((previous) => ({ ...previous, modules: toggleModule(previous.modules, id) })),
    useRecommended: () => setPlan((previous) => ({ ...previous, modules: type.recommended })),
    chooseProfile: (id: ProfileId) => setPlan((previous) => ({ ...previous, profile: id })),
  }
}
