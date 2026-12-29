import { Check } from 'lucide-react'
import { ServiceDemo } from '@/features/servicios/components/demos/service-demo'
import type { Service } from '@/features/servicios/types'

type Props = { service: Service; demoLabel: string; demoBadge: string; techLabel: string }

export function ServicePanel({ service, demoLabel, demoBadge, techLabel }: Props) {
  return (
    <div
      key={service.id}
      id={`panel-${service.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${service.id}`}
      tabIndex={0}
      className="animate-rise sticker rounded-3xl bg-card p-5 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none md:p-7"
    >
      <p className="font-display text-2xl leading-tight font-bold tracking-tight text-balance md:text-3xl">
        {service.tagline}
      </p>

      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {service.bullets.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-sun text-foreground">
              <Check aria-hidden className="size-3" />
            </span>
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-6 overflow-hidden rounded-2xl border-2 border-foreground/15 bg-background">
        <div className="flex items-center justify-between border-b-2 border-foreground/10 px-4 py-2.5">
          <span className="text-xs font-semibold text-muted-foreground">
            {demoLabel}
          </span>
          <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold text-white">
            {demoBadge}
          </span>
        </div>
        <div className="p-4 md:p-6">
          <ServiceDemo serviceId={service.id} />
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={techLabel}>
        {service.stack.map((technology) => (
          <li
            key={technology}
            className="rounded-full bg-panel px-3 py-1 text-xs font-semibold text-muted-foreground"
          >
            {technology}
          </li>
        ))}
      </ul>
    </div>
  )
}
