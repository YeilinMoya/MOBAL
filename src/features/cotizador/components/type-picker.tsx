import { Boxes, Globe, LayoutDashboard, Workflow } from 'lucide-react'
import type { ProjectType, ProjectTypeId } from '@/features/cotizador/domain/types'
import { cn } from '@/shared/ui/cn'

const TYPE_ICONS = {
  web: Globe,
  app: LayoutDashboard,
  software: Boxes,
  automation: Workflow,
} as const

type Props = {
  legend: string
  options: ProjectType[]
  selected: ProjectTypeId
  onSelect: (id: ProjectTypeId) => void
}

export function TypePicker({ legend, options, selected, onSelect }: Props) {
  return (
    <fieldset className="mt-4 grid gap-3 sm:grid-cols-2">
      <legend className="sr-only">{legend}</legend>
      {options.map((option) => {
        const Icon = TYPE_ICONS[option.id]
        const checked = selected === option.id
        return (
          <label key={option.id} className="relative block cursor-pointer">
            <input
              type="radio"
              name="project-type"
              value={option.id}
              checked={checked}
              onChange={() => onSelect(option.id)}
              className="peer sr-only"
            />
            <span
              className={cn(
                'flex h-full flex-col gap-2 rounded-2xl border-2 p-4 transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-panel',
                checked
                  ? 'border-foreground bg-brand text-white shadow-[4px_4px_0_0_var(--foreground)]'
                  : 'border-foreground/15 bg-card hover:border-foreground',
              )}
            >
              <span
                className={cn(
                  'flex size-9 items-center justify-center rounded-xl',
                  checked ? 'bg-sun text-foreground' : 'bg-brand-soft text-brand',
                )}
              >
                <Icon aria-hidden className="size-5" />
              </span>
              <span className="font-display text-lg leading-tight font-bold">
                {option.name}
              </span>
              <span
                className={cn(
                  'text-sm leading-snug',
                  checked ? 'text-white/85' : 'text-muted-foreground',
                )}
              >
                {option.description}
              </span>
            </span>
          </label>
        )
      })}
    </fieldset>
  )
}
