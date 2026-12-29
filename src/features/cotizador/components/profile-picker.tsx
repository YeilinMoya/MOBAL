import { Building2, Check, HeartHandshake, Rocket, Store } from 'lucide-react'
import type { Profile, ProfileId } from '@/features/cotizador/domain/types'
import { cn } from '@/shared/ui/cn'

const PROFILE_ICONS = {
  emprendimiento: Rocket,
  pyme: Store,
  empresa: Building2,
  social: HeartHandshake,
} as const

type Props = { options: Profile[]; selectedId: ProfileId; onSelect: (id: ProfileId) => void }

export function ProfilePicker({ options, selectedId, onSelect }: Props) {
  return (
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const Icon = PROFILE_ICONS[option.id]
        const selected = selectedId === option.id
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={selected}
            onClick={() => onSelect(option.id)}
            className={cn(
              'flex h-full flex-col gap-1.5 rounded-2xl border-2 p-4 text-left transition-all focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none',
              selected
                ? 'border-foreground bg-card shadow-[4px_4px_0_0_var(--foreground)]'
                : 'border-foreground/15 bg-card/60 hover:border-foreground',
            )}
          >
            <span className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <span
                  className={cn(
                    'flex size-8 items-center justify-center rounded-lg',
                    selected ? 'bg-brand text-white' : 'bg-panel text-foreground',
                  )}
                >
                  <Icon aria-hidden className="size-4" />
                </span>
                <span className="font-display text-base leading-tight font-bold">
                  {option.name}
                </span>
              </span>
              {selected ? (
                <span
                  aria-hidden
                  className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white"
                >
                  <Check className="size-3" />
                </span>
              ) : null}
            </span>
            <span className="text-xs leading-snug text-muted-foreground">
              {option.description}
            </span>
            <span
              className={cn(
                'mt-1 inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold',
                option.highlight
                  ? 'border-2 border-foreground bg-sun text-foreground'
                  : 'bg-brand-soft text-brand',
              )}
            >
              {option.tariff}
            </span>
          </button>
        )
      })}
    </div>
  )
}
