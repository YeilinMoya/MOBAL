export type Task = { id: number; label: string; done: boolean }

export function initialTasks(labels: string[]): Task[] {
  return labels.map((label, index) => ({ id: index + 1, label, done: index < 2 }))
}

export function toggleTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
}

export function addTask(tasks: Task[], draft: string, id: number): Task[] {
  const label = draft.trim()
  if (!label) return tasks
  return [...tasks, { id, label: label.slice(0, 80), done: false }]
}

export function taskProgress(tasks: Task[]) {
  const done = tasks.filter((task) => task.done).length
  return { done, percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0 }
}
