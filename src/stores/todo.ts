import type { Task } from '../types'
import { defineStore } from 'pinia'
import { useUserStore } from './user'

export const useTodoStore = defineStore('todos', {
  state: (): { items: Task[] } => ({ items: [] }),
  getters: {
    tasks: (state) =>
      state.items.filter((task) => task.owner === useUserStore().current)
  },
  actions: {
    add(title: string) {
      this.items.push({
        id: Date.now(),
        title,
        owner: useUserStore().current,
        done: false
      })
    },
    edit(task: Task, title: string) {
      task.title = title
    },
    toggle(task: Task) {
      task.done = !task.done
    },
    remove(task: Task) {
      this.items = this.items.filter((item) => item !== task)
    }
  },
  persist: true
})
