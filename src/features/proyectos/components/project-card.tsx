import { ArrowUpRight } from 'lucide-react'
import { ProjectPreview } from '@/features/proyectos/components/preview/project-preview'
import type { Project } from '@/features/proyectos/types'
import { cn } from '@/shared/ui/cn'

type Props = {
  project: Project
  tone: string
  categoryLabel: string
  viewCase: string
  onOpen: () => void
}

export function ProjectCard({ project, tone, categoryLabel, viewCase, onOpen }: Props) {
  return (
  <button
    type="button"
    aria-haspopup="dialog"
    onClick={() => onOpen()}
    className="sticker sticker-hover flex h-full w-full flex-col overflow-hidden rounded-3xl bg-card text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
  >
    <div className={cn('aspect-4/3 w-full overflow-hidden border-b-2 border-foreground', tone)}>
      <ProjectPreview
        kind={project.preview}
        className="transition-transform duration-500 group-hover:scale-[1.02]"
      />
    </div>
    <div className="flex flex-1 flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-semibold text-white">
          {categoryLabel}
        </span>
        <span className="text-xs font-semibold text-muted-foreground">
          {project.year}
        </span>
      </div>
      <h3 className="mt-3 flex items-baseline justify-between gap-3 font-display text-2xl font-bold tracking-tight">
        {project.name}
        <ArrowUpRight
          aria-hidden
          className="size-5 shrink-0 text-brand transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </h3>
      <p className="mt-1 text-sm font-semibold text-foreground/85">
        {project.title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {project.summary}
      </p>
      <p className="mt-auto pt-4 text-sm font-semibold text-brand">{viewCase}</p>
    </div>
  </button>
  )
}
