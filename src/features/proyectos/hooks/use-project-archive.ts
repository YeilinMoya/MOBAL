'use client'

import { useEffect, useRef, useState } from 'react'
import { filterProjects, type CategoryFilter } from '@/features/proyectos/domain/filter'
import type { Project } from '@/features/proyectos/types'

export function useProjectArchive(projects: Project[]) {
  const [filter, setFilter] = useState<CategoryFilter>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const selected = projects.find((project) => project.id === selectedId) ?? null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (selected && !dialog.open) {
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!selected && dialog.open) {
      dialog.close()
    }
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [selected])

  return {
    filter,
    setFilter,
    filtered: filterProjects(projects, filter),
    selected,
    setSelectedId,
    dialogRef,
  }
}
