import { describe, expect, it } from 'vitest'
import { addTask, initialTasks, taskProgress, toggleTask } from './tasks'

describe('tareas de la demo', () => {
  const tasks = initialTasks(['a', 'b', 'c', 'd'])

  it('calcula el progreso', () => {
    expect(taskProgress(tasks)).toEqual({ done: 2, percent: 50 })
    expect(taskProgress(toggleTask(tasks, 3)).percent).toBe(75)
  })

  it('ignora tareas vacías', () => {
    expect(addTask(tasks, '   ', 9)).toBe(tasks)
  })
})
