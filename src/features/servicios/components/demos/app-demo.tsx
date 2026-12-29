'use client'

import { Check, Plus } from 'lucide-react'
import type { DemoCopy } from '@/features/servicios/content/demos'
import { useTaskList } from '@/features/servicios/hooks/use-task-list'
import { cn } from '@/shared/ui/cn'

export function AppDemo({ copy }: { copy: DemoCopy['app'] }) {
  const { tasks, draft, setDraft, submit, toggle, done, percent: progress } = useTaskList(
    copy.initialTasks,
  )

  return (
    <div>
      <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border-2 border-foreground/20 bg-card">
        <div className="flex items-center justify-between gap-3 border-b-2 border-foreground/10 px-4 py-3">
          <div>
            <p className="text-sm font-bold">{copy.title}</p>
            <p className="text-xs text-muted-foreground">{copy.subtitle}</p>
          </div>
          <span className="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
            {done}/{tasks.length} {copy.ready}
          </span>
        </div>
        <div className="px-4 pt-3">
          <div
            role="progressbar"
            aria-label={copy.progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-2 overflow-hidden rounded-full bg-foreground/10"
          >
            <div
              className="h-full rounded-full bg-brand transition-[width] duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <ul className="mt-2 divide-y-2 divide-foreground/5">
          {tasks.map((task) => (
            <li key={task.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={task.done}
                onClick={() => toggle(task.id)}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-panel focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-inset focus-visible:outline-none"
              >
                <span
                  aria-hidden
                  className={cn(
                    'flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors',
                    task.done ? 'border-brand bg-brand text-white' : 'border-foreground/30',
                  )}
                >
                  {task.done ? <Check className="size-3" /> : null}
                </span>
                <span
                  className={cn(
                    'text-sm transition-colors',
                    task.done ? 'text-muted-foreground line-through' : 'text-foreground',
                  )}
                >
                  {task.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <form onSubmit={submit} className="flex items-center gap-2 border-t-2 border-foreground/10 p-3">
          <label htmlFor="demo-task" className="sr-only">
            {copy.newTaskLabel}
          </label>
          <input
            id="demo-task"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={80}
            placeholder={copy.placeholder}
            className="h-10 min-w-0 flex-1 rounded-full border-2 border-foreground/15 bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:border-brand focus-visible:outline-none"
          />
          <button
            type="submit"
            aria-label={copy.addTask}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Plus aria-hidden className="size-4" />
          </button>
        </form>
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">{copy.caption}</p>
    </div>
  )
}
