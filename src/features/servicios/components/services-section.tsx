'use client'

import { ServicePanel } from '@/features/servicios/components/service-panel'
import { ServiceTabs } from '@/features/servicios/components/service-tabs'
import { SERVICES_COPY } from '@/features/servicios/content/section'
import { SERVICES } from '@/features/servicios/content/services'
import { useServiceTabs } from '@/features/servicios/hooks/use-service-tabs'
import { useLanguage } from '@/shared/i18n/language-context'
import { HighlightTitle } from '@/shared/ui/highlight-title'
import { Reveal } from '@/shared/ui/reveal'
import { SectionHeading } from '@/shared/ui/section-heading'

export function ServicesSection() {
  const { lang } = useLanguage()
  const copy = SERVICES_COPY[lang]
  const services = SERVICES[lang]
  const tabs = useServiceTabs(services)

  return (
    <section id="servicios" aria-label={copy.aria} className="border-b-2 border-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            index="01"
            label={copy.label}
            title={<HighlightTitle {...copy} />}
            description={copy.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <ServiceTabs label={copy.tabsLabel} services={services} {...tabs} />
            <p className="mt-5 text-sm text-muted-foreground">{copy.keyboardHint}</p>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <ServicePanel
                key={tabs.activeService.id}
                service={tabs.activeService}
                demoLabel={copy.demoLabel}
                demoBadge={copy.demoBadge}
                techLabel={copy.techLabel}
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
