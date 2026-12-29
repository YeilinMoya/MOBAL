'use client'

import { ProjectCard } from '@/features/proyectos/components/project-card'
import { ProjectDetail } from '@/features/proyectos/components/project-detail'
import { ProjectFilters } from '@/features/proyectos/components/project-filters'
import { PROJECTS } from '@/features/proyectos/content/projects'
import { PROJECTS_COPY } from '@/features/proyectos/content/section'
import { useProjectArchive } from '@/features/proyectos/hooks/use-project-archive'
import { useLanguage } from '@/shared/i18n/language-context'
import { HighlightTitle } from '@/shared/ui/highlight-title'
import { Reveal } from '@/shared/ui/reveal'
import { SectionHeading } from '@/shared/ui/section-heading'

const PREVIEW_TONES = ['bg-sun', 'bg-brand-soft', 'bg-brand']

export function ProjectsSection() {
  const { lang } = useLanguage()
  const copy = PROJECTS_COPY[lang]
  const { projects, projectCategories, categoryLabels } = PROJECTS[lang]
  const { filter, setFilter, filtered, selected, setSelectedId, dialogRef } =
    useProjectArchive(projects)

  return (
    <section id="proyectos" aria-label={copy.aria} className="border-b-2 border-foreground">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            index="03"
            label={copy.label}
            title={<HighlightTitle {...copy} />}
            description={copy.description}
          />
        </Reveal>

        <Reveal delay={80}>
          <ProjectFilters
            label={copy.filterGroup}
            categories={projectCategories}
            projects={projects}
            active={filter}
            onSelect={setFilter}
          />
        </Reveal>

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <li key={project.id} className="h-full">
              <Reveal delay={(index % 3) * 80} className="h-full">
                <ProjectCard
                  project={project}
                  tone={PREVIEW_TONES[index % PREVIEW_TONES.length]}
                  categoryLabel={categoryLabels[project.category]}
                  viewCase={copy.viewCase}
                  onOpen={() => setSelectedId(project.id)}
                />
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs text-muted-foreground">{copy.footnote}</p>

        <dialog
          ref={dialogRef}
          aria-labelledby="case-dialog-title"
          onClose={() => setSelectedId(null)}
          onClick={(event) => {
            if (event.target === dialogRef.current) setSelectedId(null)
          }}
          className="m-auto max-h-[88svh] w-[min(92vw,46rem)] overflow-y-auto rounded-3xl border-2 border-foreground bg-card p-0 text-card-foreground shadow-[6px_6px_0_0_var(--foreground)]"
        >
          {selected ? (
            <ProjectDetail
              project={selected}
              categoryLabel={categoryLabels[selected.category]}
              copy={copy}
              onClose={() => setSelectedId(null)}
            />
          ) : null}
        </dialog>
      </div>
    </section>
  )
}
