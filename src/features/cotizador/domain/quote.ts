import { PLAN_DATA } from '@/features/cotizador/content/plan'
import { estimatePlan } from '@/features/cotizador/domain/estimate'
import { getModules, getProfile, getProjectType } from '@/features/cotizador/domain/selectors'
import type { PlanState } from '@/features/cotizador/domain/types'
import type { Lang } from '@/shared/i18n/lang'
import { formatMessage, type MessageSection } from '@/shared/messages/format'

export function planReference(plan: PlanState): string {
  const base = getProjectType(plan.type)
  const seed = `${base.id}-${plan.modules.length}-${plan.profile}`
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 900
  }
  return `MBL-${plan.modules.length}${base.id.slice(0, 2).toUpperCase()}-${String(hash + 100).padStart(3, '0')}`
}

export function planSections(plan: PlanState, lang: Lang = 'es'): MessageSection[] {
  const data = PLAN_DATA[lang]
  const { labels } = data
  const modules = getModules(plan.modules, lang)
  const profile = getProfile(plan.profile, lang)
  const estimate = estimatePlan(plan)

  return [
    { title: labels.project, lines: [getProjectType(plan.type, lang).name] },
    {
      title: labels.build,
      lines: modules.length ? modules.map((module) => module.name) : [labels.baseOnly],
      list: true,
    },
    {
      title: labels.details,
      lines: [
        `${labels.forWho}: ${profile.name}`,
        profile.tariff,
        `${labels.timeline}: ${estimate.weeks[0]} – ${estimate.weeks[1]} ${labels.weeks}`,
        `${labels.complexity}: ${data.complexity[estimate.complexity]}`,
      ],
      list: true,
    },
  ]
}

export function quoteRequest(plan: PlanState, lang: Lang = 'es') {
  const { labels } = PLAN_DATA[lang]
  const type = getProjectType(plan.type, lang)
  const profile = getProfile(plan.profile, lang)
  const reference = planReference(plan)
  const message = {
    intro: labels.quoteIntro,
    sections: planSections(plan, lang),
    footer: `${labels.reference}: ${reference}`,
  }

  return {
    subject: `${labels.quoteSubject} — ${type.name} (${profile.name}) · ${reference}`,
    whatsapp: formatMessage(message, 'whatsapp'),
    email: formatMessage(message, 'email'),
  }
}
