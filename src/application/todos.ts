import type { Task, TaskInput } from '../types'
import { validate } from '../domain/tasks'

export interface TodoRepository {
  load(owner: string): Task[]
  save(owner: string, tasks: Task[]): void
}

function fields(data: TaskInput) {
  const error = validate(data)
  if (error) throw new Error(error)
  return {
    title: data.title.trim(),
    startDate: data.startDate,
    dueDate: data.dueDate,
    priority: data.priority ?? 0,
    tags: data.tags ?? []
  }
}

export function createTodos(repo: TodoRepository) {
  function save(owner: string, tasks: Task[]) {
    repo.save(owner, tasks)
    return tasks
  }

  return {
    load(owner: string) {
      return repo.load(owner)
    },
    add(owner: string, data: TaskInput) {
      const tasks = repo.load(owner)
      const id = Math.max(0, ...tasks.map((task) => task.id)) + 1
      return save(owner, [
        ...tasks,
        { id, owner, done: false, ...fields(data) }
      ])
    },
    edit(owner: string, id: number, data: TaskInput) {
      const changes = fields(data)
      return save(
        owner,
        repo
          .load(owner)
          .map((task) => (task.id === id ? { ...task, ...changes } : task))
      )
    },
    toggle(owner: string, id: number) {
      return save(
        owner,
        repo
          .load(owner)
          .map((task) =>
            task.id === id ? { ...task, done: !task.done } : task
          )
      )
    },
    remove(owner: string, id: number) {
      return save(
        owner,
        repo.load(owner).filter((task) => task.id !== id)
      )
    }
  }
}
