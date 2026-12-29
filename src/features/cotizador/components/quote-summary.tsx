import { ArrowUpRight, Mail, Sparkles } from 'lucide-react'
import type { BuilderCopy } from '@/features/cotizador/content/section'
import { complexityLabel } from '@/features/cotizador/domain/estimate'
import { planReference } from '@/features/cotizador/domain/quote'
import type { PlanData } from '@/features/cotizador/domain/types'
import type { useBuilder } from '@/features/cotizador/hooks/use-builder'
import { mailtoHref, whatsappHref } from '@/shared/config/contact'
import type { Lang } from '@/shared/i18n/lang'
import { cn } from '@/shared/ui/cn'
import { WhatsAppIcon } from '@/shared/ui/whatsapp-icon'

type Props = {
  lang: Lang
  copy: BuilderCopy
  labels: PlanData['labels']
  builder: ReturnType<typeof useBuilder>
}

export function QuoteSummary({ lang, copy, labels, builder }: Props) {
  const { plan, type, estimate, profile, selectedModules, quote, sendPlanToContact } = builder

  return (
<aside
  aria-label={copy.summaryAria}
  className="sticker overflow-hidden rounded-3xl bg-brand text-white"
>
  <div className="flex items-center justify-between gap-3 border-b-2 border-white/20 px-5 py-4">
    <span className="font-display text-lg font-bold">{copy.summaryTitle}</span>
    <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold tracking-wide">
      {planReference(plan)}
    </span>
  </div>

  <div aria-live="polite" className="p-5">
    <p className="text-xs font-semibold text-white/65">{labels.project}</p>
    <p className="mt-1 font-display text-2xl leading-tight font-bold">{type.name}</p>

    <p className="mt-5 text-xs font-semibold text-white/65">{labels.build}</p>
    {selectedModules.length ? (
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {selectedModules.map((module) => (
          <li
            key={module.id}
            className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium"
          >
            {module.name}
          </li>
        ))}
      </ul>
    ) : (
      <p className="mt-1 text-sm text-white/75">{labels.baseOnly}</p>
    )}

    <dl className="mt-5 grid grid-cols-2 gap-4 border-t-2 border-white/20 pt-4">
      <div className="col-span-2">
        <dt className="text-xs font-semibold text-white/65">{labels.forWho}</dt>
        <dd className="mt-1 flex flex-wrap items-center gap-2">
          <span className="font-display text-lg font-bold">{profile.name}</span>
          <span
            className={cn(
              'rounded-full px-2.5 py-0.5 text-[11px] font-bold',
              profile.highlight
                ? 'bg-sun text-foreground'
                : 'bg-white/15 text-white',
            )}
          >
            {profile.tariff}
          </span>
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold text-white/65">{labels.timeline}</dt>
        <dd className="mt-1 font-display text-lg font-bold tabular-nums">
          {estimate.weeks[0]}–{estimate.weeks[1]} {copy.weeks}
        </dd>
      </div>
      <div>
        <dt className="text-xs font-semibold text-white/65">{labels.complexity}</dt>
        <dd className="mt-1 font-display text-lg font-bold">
          {complexityLabel(estimate.complexity, lang)}
        </dd>
      </div>
    </dl>

    <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-white/10 p-4 text-sm leading-relaxed text-white/90">
      <Sparkles aria-hidden className="mt-0.5 size-4 shrink-0 text-sun" />
      {profile.tariffNote}
    </p>
  </div>

  <div className="border-t-2 border-white/20 p-5">
    <div className="grid gap-2">
      <a
        href={whatsappHref(quote.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        className="sticker-sm sticker-hover inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl bg-sun px-4 font-display text-base font-bold text-foreground focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand focus-visible:outline-none"
      >
        <WhatsAppIcon className="size-5 shrink-0" />
        {copy.sendWhatsapp}
      </a>
      <a
        href={mailtoHref(quote.subject, quote.email)}
        className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-white/40 px-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
      >
        <Mail aria-hidden className="size-4" />
        {copy.sendEmail}
      </a>
    </div>
    <button
      type="button"
      onClick={sendPlanToContact}
      className="mx-auto mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-semibold text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
    >
      {copy.openForm}
      <ArrowUpRight aria-hidden className="size-3.5" />
    </button>
    <p className="mt-3 text-xs leading-relaxed text-white/75">{copy.sendNote}</p>
  </div>
</aside>
  )
}
