import { Check } from 'lucide-react'
import type { BuilderModule, ModuleId } from '@/features/cotizador/domain/types'
import { cn } from '@/shared/ui/cn'

type Props = {
  modules: BuilderModule[]
  selectedIds: ModuleId[]
  week: string
  weeks: string
  onToggle: (id: ModuleId) => void
}

export function ModulePicker({ modules, selectedIds, week, weeks, onToggle }: Props) {
  return (
    <div className="mt-4 grid gap-2 sm:grid-cols-2">
      {modules.map((module) => {
        const selected = selectedIds.includes(module.id)
        return (
          <button
            key={module.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onToggle(module.id)}
            className={cn(
              'flex h-full items-start gap-3 rounded-2xl border-2 p-3.5 text-left transition-all focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none',
              selected
                ? 'border-foreground bg-sun shadow-[3px_3px_0_0_var(--foreground)]'
                : 'border-foreground/15 bg-card hover:border-foreground',
            )}
          >
            <span
              aria-hidden
              className={cn(
                'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors',
                selected
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-foreground/30 bg-card',
              )}
            >
              {selected ? <Check className="size-3" /> : null}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-foreground">{module.name}</span>
              <span
                className={cn(
                  'mt-0.5 block text-xs leading-snug',
                  selected ? 'text-foreground/75' : 'text-muted-foreground',
                )}
              >
                {module.description}
              </span>
              <span
                className={cn(
                  'mt-1.5 block text-[11px] font-semibold',
                  selected ? 'text-foreground/70' : 'text-muted-foreground',
                )}
              >
                +{module.weeks[0] === module.weeks[1] ? module.weeks[0] : `${module.weeks[0]}–${module.weeks[1]}`}{' '}
                {module.weeks[1] === 1 ? week : weeks}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
