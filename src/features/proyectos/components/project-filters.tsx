import { filterProjects, type CategoryFilter } from '@/features/proyectos/domain/filter'
import type { Project } from '@/features/proyectos/types'
import { cn } from '@/shared/ui/cn'

type Props = {
  label: string
  categories: { id: CategoryFilter; label: string }[]
  projects: Project[]
  active: CategoryFilter
  onSelect: (id: CategoryFilter) => void
}

export function ProjectFilters({ label, categories, projects, active, onSelect }: Props) {
  return (
  <div
    role="group"
    aria-label={label}
    className="mt-8 flex flex-wrap gap-2"
  >
    {categories.map((category) => {
      const count = filterProjects(projects, category.id).length
      const isActive = active === category.id
      return (
        <button
          key={category.id}
          type="button"
          aria-pressed={isActive}
          onClick={() => onSelect(category.id)}
          className={cn(
            'inline-flex h-10 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none',
            isActive
              ? 'border-foreground bg-foreground text-background'
              : 'border-foreground/20 bg-card text-foreground hover:border-foreground',
          )}
        >
          {category.label}
          <span className="text-xs tabular-nums opacity-65">{count}</span>
        </button>
      )
    })}
  </div>
  )
}
