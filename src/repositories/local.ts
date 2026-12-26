import type { TodoRepository } from '../application/todos'
import type { Task } from '../types'
import { validate } from '../domain/tasks'

function read(): Task[] {
  try {
    const saved = JSON.parse(localStorage.getItem('todos') || '{}')
    if (!Array.isArray(saved?.items)) return []
    const tasks: Task[] = []
    for (const item of saved.items) {
      if (
        !Number.isInteger(item?.id) ||
        typeof item.owner !== 'string' ||
        typeof item.title !== 'string' ||
        typeof item.done !== 'boolean'
      )
        continue
      const task: Task = { priority: 0, tags: [], ...item }
      if (
        Array.isArray(task.tags) &&
        task.tags.every((tag) => typeof tag === 'string') &&
        !validate(task)
      )
        tasks.push(task)
    }
    return tasks
  } catch {
    return []
  }
}

export const localRepository: TodoRepository = {
  load(owner) {
    return read().filter((task) => task.owner === owner)
  },
  save(owner, tasks) {
    const others = read().filter((task) => task.owner !== owner)
    localStorage.setItem(
      'todos',
      JSON.stringify({ items: [...others, ...tasks] })
    )
  }
}
