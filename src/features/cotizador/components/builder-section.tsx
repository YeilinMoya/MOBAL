'use client'

import { ModulePicker } from '@/features/cotizador/components/module-picker'
import { ProfilePicker } from '@/features/cotizador/components/profile-picker'
import { QuoteSummary } from '@/features/cotizador/components/quote-summary'
import { StepHeading } from '@/features/cotizador/components/step-heading'
import { TypePicker } from '@/features/cotizador/components/type-picker'
import { PLAN_DATA } from '@/features/cotizador/content/plan'
import { BUILDER_COPY } from '@/features/cotizador/content/section'
import { useBuilder } from '@/features/cotizador/hooks/use-builder'
import { useLanguage } from '@/shared/i18n/language-context'
import { HighlightTitle } from '@/shared/ui/highlight-title'
import { Reveal } from '@/shared/ui/reveal'
import { SectionHeading } from '@/shared/ui/section-heading'

export function BuilderSection() {
  const { lang } = useLanguage()
  const copy = BUILDER_COPY[lang]
  const { projectTypes, modules, profiles, labels } = PLAN_DATA[lang]
  const builder = useBuilder(lang)
  const { plan, estimate, isRecommended } = builder

  return (
    <section
      id="cotizador"
      aria-label={copy.sectionAria}
      className="relative overflow-hidden border-b-2 border-foreground bg-panel"
    >
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            index="02"
            label={copy.label}
            title={<HighlightTitle {...copy} />}
            description={copy.description}
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-10 lg:col-span-7">
            <Reveal>
              <StepHeading step="A" title={copy.stepA} />
              <TypePicker
                legend={copy.typeLegend}
                options={projectTypes}
                selected={plan.type}
                onSelect={builder.chooseType}
              />
            </Reveal>

            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <StepHeading step="B" title={copy.stepB} />
                <p className="text-sm font-semibold text-muted-foreground">
                  {estimate.moduleCount}{' '}
                  {estimate.moduleCount === 1 ? copy.selectedOne : copy.selectedMany}
                </p>
              </div>
              <ModulePicker
                modules={modules}
                selectedIds={plan.modules}
                week={copy.week}
                weeks={copy.weeks}
                onToggle={builder.toggle}
              />
              {!isRecommended ? (
                <button
                  type="button"
                  onClick={builder.useRecommended}
                  className="mt-4 rounded-full border-2 border-foreground/20 bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
                >
                  {copy.useSuggested}
                </button>
              ) : null}
            </Reveal>

            <Reveal>
              <StepHeading step="C" title={copy.stepC} />
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {copy.profileHelp}
              </p>
              <ProfilePicker
                options={profiles}
                selectedId={plan.profile}
                onSelect={builder.chooseProfile}
              />
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:sticky lg:top-24 lg:col-span-5">
            <QuoteSummary lang={lang} copy={copy} labels={labels} builder={builder} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
