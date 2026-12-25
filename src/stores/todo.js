import { defineStore } from 'pinia'
import { useUserStore } from './user'

export const useTodoStore = defineStore('todos', {
    state: () => ({ items: [] }),
    getters: {
        tasks: state => state.items.filter(task => task.owner === useUserStore().current)
    },
    actions: {
        add(title) {
            this.items.push({ id: Date.now(), title, owner: useUserStore().current, done: false })
        },
        edit(task, title) {
            task.title = title
        },
        toggle(task) {
            task.done = !task.done
        },
        remove(task) {
            this.items = this.items.filter(item => item !== task)
        }
    },
    persist: true
})
