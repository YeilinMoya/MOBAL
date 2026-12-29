import { ArrowUpRight, Check, X } from 'lucide-react'
import { ChipList } from '@/features/proyectos/components/chip-list'
import { ProjectPreview } from '@/features/proyectos/components/preview/project-preview'
import type { ProjectsCopy } from '@/features/proyectos/content/section'
import type { Project } from '@/features/proyectos/types'

type Props = { project: Project; categoryLabel: string; copy: ProjectsCopy; onClose: () => void }

export function ProjectDetail({ project, categoryLabel, copy, onClose }: Props) {
  return (
<div>
  <div className="relative border-b-2 border-foreground bg-brand-soft">
    <ProjectPreview
      kind={project.preview}
      className="h-64 pt-12 pb-3 sm:h-72 sm:pt-6 sm:pb-6"
    />
    <button
      type="button"
      onClick={() => onClose()}
      aria-label={copy.closeCase}
      className="sticker-sm absolute top-3 right-3 inline-flex size-10 items-center justify-center rounded-full bg-card text-foreground transition-colors hover:bg-sun focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <X aria-hidden className="size-4" />
    </button>
  </div>

  <div className="p-6 md:p-8">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-muted-foreground">
      <span className="rounded-full bg-brand px-2.5 py-0.5 text-white">
        {categoryLabel}
      </span>
      <span>{project.sector}</span>
      <span aria-hidden>·</span>
      <span>{project.year}</span>
    </div>

    <h2
      id="case-dialog-title"
      className="mt-3 font-display text-3xl leading-none font-extrabold tracking-tight md:text-4xl"
    >
      {project.name}
    </h2>
    <p className="mt-2 text-lg font-semibold text-foreground/85">{project.title}</p>
    <p className="mt-3 leading-relaxed text-muted-foreground">{project.summary}</p>

    {project.url ? (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="sticker-sm sticker-hover mt-5 inline-flex h-11 items-center gap-2 rounded-2xl bg-sun px-4 text-sm font-bold text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {project.privateAccess ? copy.visitPrivate : copy.visitSite}
        <ArrowUpRight aria-hidden className="size-4" />
      </a>
    ) : null}

    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl bg-panel p-4">
        <h3 className="text-xs font-bold text-brand">{copy.challenge}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
          {project.challenge}
        </p>
      </div>
      <div className="rounded-2xl bg-panel p-4">
        <h3 className="text-xs font-bold text-brand">{copy.solution}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
          {project.solution}
        </p>
      </div>
    </div>

    <div className="mt-6">
      <h3 className="text-xs font-bold text-brand">{copy.outcome}</h3>
      <ul className="mt-3 flex flex-col gap-2">
        {project.outcome.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-sun text-foreground">
              <Check aria-hidden className="size-3" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>

    <div className="mt-6 grid gap-5 border-t-2 border-foreground/10 pt-6 sm:grid-cols-2">
      <ChipList label={copy.features} items={project.features} />
      <ChipList label={copy.stack} items={project.stack} />
    </div>
  </div>
</div>
  )
}
