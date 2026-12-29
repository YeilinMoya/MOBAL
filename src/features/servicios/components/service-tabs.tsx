import { ArrowUpRight } from 'lucide-react'
import type { useServiceTabs } from '@/features/servicios/hooks/use-service-tabs'
import type { Service } from '@/features/servicios/types'
import { cn } from '@/shared/ui/cn'

type Props = { label: string; services: Service[] } & ReturnType<typeof useServiceTabs>

export function ServiceTabs({ label, services, activeId, setActiveId, tabRefs, onTabKeyDown }: Props) {
  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation="vertical"
      className="flex flex-col gap-3"
    >
      {services.map((service, index) => {
        const isActive = service.id === activeId
        return (
          <button
            key={service.id}
            ref={(node) => {
              tabRefs.current[service.id] = node
            }}
            type="button"
            role="tab"
            id={`tab-${service.id}`}
            aria-selected={isActive}
            aria-controls={`panel-${service.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => setActiveId(service.id)}
            onKeyDown={(event) => onTabKeyDown(event, index)}
            className={cn(
              'group flex items-center justify-between gap-4 rounded-2xl border-2 px-5 py-4 text-left transition-all focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none md:py-5',
              isActive
                ? 'border-foreground bg-brand text-white shadow-[5px_5px_0_0_var(--foreground)]'
                : 'border-foreground/15 bg-card text-foreground hover:border-foreground',
            )}
          >
            <span className="flex items-center gap-4">
              <span
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-xl font-display text-base font-bold',
                  isActive ? 'bg-sun text-foreground' : 'bg-brand-soft text-brand',
                )}
              >
                {service.index}
              </span>
              <span className="font-display text-2xl font-bold tracking-tight md:text-3xl">
                {service.name}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden
              className={cn(
                'size-5 shrink-0 transition-transform duration-200',
                isActive
                  ? 'text-sun'
                  : 'text-muted-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}
