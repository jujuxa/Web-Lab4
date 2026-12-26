import type { TodoRepository } from '../application/todos'
import type { Task } from '../types'

const lists = new Map<string, Task[]>()

export const memoryRepository: TodoRepository = {
  load(owner) {
    return lists.get(owner) ?? []
  },
  save(owner, tasks) {
    lists.set(owner, tasks)
  }
}
