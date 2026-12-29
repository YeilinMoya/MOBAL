import type { ContactCopy } from '@/features/contacto/content/section'
import { estimatePlan, getProfile, getProjectType, type PlanState } from '@/features/cotizador'
import type { Lang } from '@/shared/i18n/lang'

type Props = {
  lang: Lang
  copy: ContactCopy
  plan: PlanState
  attached: boolean
  onChange: (value: boolean) => void
}

export function AttachQuote({ lang, copy, plan, attached, onChange }: Props) {
  const projectType = getProjectType(plan.type, lang)
  const profile = getProfile(plan.profile, lang)
  const estimate = estimatePlan(plan)

  return (
<div className="mt-5 rounded-2xl border-2 border-foreground/15 bg-background p-4">
  <label className="flex cursor-pointer items-start gap-3">
    <input
      type="checkbox"
      checked={attached}
      onChange={(event) => onChange(event.target.checked)}
      className="mt-0.5 size-4 shrink-0 accent-brand"
    />
    <span>
      <span className="block text-sm font-bold text-foreground">
        {copy.attachTitle}
      </span>
      <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
        {projectType.name} · {estimate.moduleCount}{' '}
        {estimate.moduleCount === 1 ? copy.pieceOne : copy.pieceMany} ·{' '}
        {profile.name} ({profile.tariff}) · {estimate.weeks[0]}–
        {estimate.weeks[1]} {copy.weeksUnit}. {copy.attachNote}
      </span>
    </span>
  </label>
</div>
  )
}
