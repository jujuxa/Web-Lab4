import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useUserStore } from './user'
import type { Task, TaskInput } from '../types'
import { createTodos } from '../application/todos'
import { localRepository } from '../repositories/local'

const todos = createTodos(localRepository)

export const useTodoStore = defineStore('todos', () => {
  const user = useUserStore()
  const tasks = ref<Task[]>([])

  function load() {
    tasks.value = todos.load(user.current)
  }

  function save(task: Task | null, data: TaskInput) {
    tasks.value = task
      ? todos.edit(user.current, task.id, data)
      : todos.add(user.current, data)
  }

  function toggle(task: Task) {
    tasks.value = todos.toggle(user.current, task.id)
  }

  function remove(task: Task) {
    tasks.value = todos.remove(user.current, task.id)
  }

  return { tasks, load, save, toggle, remove }
})
