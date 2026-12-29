'use client'

import { SectionHeading } from '@/shared/ui/section-heading'
import { Reveal } from '@/shared/ui/reveal'
import { useLanguage } from '@/shared/i18n/language-context'
import { PROCESS_STEPS } from '@/features/proceso/content/steps'
import { PROCESS_COPY } from '@/features/proceso/content/section'

export function ProcessSection() {
  const { lang } = useLanguage()
  const copy = PROCESS_COPY[lang]
  const steps = PROCESS_STEPS[lang]

  return (
    <section
      id="proceso"
      aria-label={copy.aria}
      className="relative overflow-hidden border-b-2 border-foreground bg-brand text-white"
    >
      <div aria-hidden className="bg-dots-light pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            tone="invert"
            index="04"
            label={copy.label}
            title={copy.title}
            description={copy.description}
          />
        </Reveal>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.index}>
              <Reveal delay={index * 80} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border-2 border-foreground bg-card p-6 text-foreground shadow-[5px_5px_0_0_var(--foreground)]">
                  <span className="font-display text-5xl leading-none font-extrabold text-brand">
                    {step.index}
                  </span>
                  <h3 className="mt-4 font-display text-2xl leading-tight font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  <p className="mt-4 inline-flex w-fit rounded-full bg-sun px-3 py-1 text-xs font-bold text-foreground">
                    {step.deliverable}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
