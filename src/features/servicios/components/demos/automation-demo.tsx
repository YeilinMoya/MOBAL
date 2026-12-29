'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import type { DemoCopy } from '@/features/servicios/content/demos'
import { cn } from '@/shared/ui/cn'

type ModeId = 'manual' | 'auto'

export function AutomationDemo({ copy }: { copy: DemoCopy['automation'] }) {
  const [mode, setMode] = useState<ModeId>('manual')
  const current = copy.modes[mode]
  const maxMinutes = copy.modes.manual.minutes

  return (
    <div>
      <div
        role="group"
        aria-label={copy.groupLabel}
        className="inline-flex gap-1 rounded-full border-2 border-foreground/15 bg-card p-1 sm:mx-auto sm:flex"
      >
        {(Object.keys(copy.modes) as ModeId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            className={cn(
              'rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none',
              mode === id ? 'bg-brand text-white' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {copy.modes[id].label}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-5 w-full max-w-md overflow-hidden rounded-2xl border-2 border-foreground/20 bg-card">
        <ul key={mode} className="animate-rise divide-y-2 divide-foreground/5">
          {current.steps.map((step, index) => (
            <li key={step} className="flex items-center gap-3 px-4 py-2.5 text-sm">
              {mode === 'auto' ? (
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check aria-hidden className="size-3" />
                </span>
              ) : (
                <span aria-hidden className="size-5 shrink-0 rounded-full border-2 border-foreground/20" />
              )}
              <span className="text-xs font-semibold text-muted-foreground">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className={mode === 'manual' ? 'text-muted-foreground' : 'text-foreground'}>
                {step}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-5 w-full max-w-md space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-24 text-xs font-semibold text-muted-foreground">{copy.rowManual}</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full rounded-full bg-muted-foreground/50" style={{ width: '100%' }} />
          </div>
          <span className="w-14 text-right text-xs font-semibold text-muted-foreground">
            {copy.modes.manual.minutes} min
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-24 text-xs font-semibold text-brand">{copy.rowAuto}</span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
            <div
              className="h-full rounded-full bg-brand transition-[width] duration-700"
              style={{ width: `${Math.max(6, (current.minutes / maxMinutes) * 100)}%` }}
            />
          </div>
          <span className="w-14 text-right text-xs font-semibold text-brand">
            {copy.modes.auto.minutes} min
          </span>
        </div>
        <p className="pt-1 text-center text-xs text-muted-foreground">{copy.caption}</p>
      </div>
    </div>
  )
}
