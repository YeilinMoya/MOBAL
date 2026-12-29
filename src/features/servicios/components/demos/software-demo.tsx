'use client'

import { Check, Play, RotateCcw } from 'lucide-react'
import type { DemoCopy } from '@/features/servicios/content/demos'
import { stepState } from '@/features/servicios/domain/flow'
import { useFlowRunner } from '@/features/servicios/hooks/use-flow-runner'
import { cn } from '@/shared/ui/cn'

export function SoftwareDemo({ copy }: { copy: DemoCopy['software'] }) {
  const { phase, activeStep, start, reset } = useFlowRunner(copy.steps.length)

  return (
    <div>
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border-2 border-foreground/20 bg-card">
        <div className="flex items-center justify-between border-b-2 border-foreground/10 px-4 py-3">
          <div>
            <p className="text-sm font-bold">{copy.title}</p>
            <p className="text-xs text-muted-foreground">{copy.subtitle}</p>
          </div>
          <span
            className={cn(
              'rounded-full px-2.5 py-1 text-xs font-semibold',
              phase === 'done'
                ? 'bg-brand text-white'
                : phase === 'running'
                  ? 'bg-sun text-foreground'
                  : 'bg-panel text-muted-foreground',
            )}
          >
            {copy.status[phase]}
          </span>
        </div>

        <ol className="divide-y-2 divide-foreground/5">
          {copy.steps.map((step, index) => {
            const state = stepState(phase, index, activeStep)
            return (
              <li key={step} className="flex items-center justify-between gap-3 px-4 py-2.5">
                <span className="flex items-center gap-3 text-sm">
                  <span
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold',
                      state === 'done'
                        ? 'bg-brand text-white'
                        : state === 'running'
                          ? 'bg-sun text-foreground'
                          : 'bg-panel text-muted-foreground',
                    )}
                  >
                    {state === 'done' ? <Check aria-hidden className="size-3.5" /> : index + 1}
                  </span>
                  <span className={cn(state === 'idle' ? 'text-muted-foreground' : 'text-foreground')}>
                    {step}
                  </span>
                </span>
                {state === 'running' ? (
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-brand">
                    <span className="animate-blink size-1.5 rounded-full bg-brand" />
                    {copy.inProgress}
                  </span>
                ) : null}
              </li>
            )
          })}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-foreground/10 px-4 py-3">
          <p role="status" className="text-xs text-muted-foreground">
            {phase === 'idle'
              ? copy.idleNote
              : phase === 'running'
                ? `${copy.stepLabel} ${activeStep + 1} ${copy.ofLabel} ${copy.steps.length}`
                : copy.doneNote}
          </p>
          {phase === 'done' ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border-2 border-foreground/20 px-3.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
            >
              <RotateCcw aria-hidden className="size-3.5" />
              {copy.reset}
            </button>
          ) : (
            <button
              type="button"
              onClick={start}
              disabled={phase === 'running'}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-xs font-semibold text-white transition-colors hover:bg-brand/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-70"
            >
              <Play aria-hidden className="size-3.5" />
              {phase === 'running' ? copy.runningCta : copy.runCta}
            </button>
          )}
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">{copy.caption}</p>
    </div>
  )
}
