'use client'

import { useState, type FormEvent } from 'react'
import { addTask, initialTasks, taskProgress, toggleTask } from '@/features/servicios/domain/tasks'

export function useTaskList(labels: string[]) {
  const [tasks, setTasks] = useState(() => initialTasks(labels))
  const [draft, setDraft] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!draft.trim()) return
    setTasks((previous) => addTask(previous, draft, Date.now()))
    setDraft('')
  }

  return {
    tasks,
    draft,
    setDraft,
    submit,
    toggle: (id: number) => setTasks((previous) => toggleTask(previous, id)),
    ...taskProgress(tasks),
  }
}
