import type { User } from '../types'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('users', {
  state: (): { accounts: User[]; current: string } => ({
    accounts: [],
    current: ''
  }),
  actions: {
    register(email: string, password: string) {
      if (this.accounts.some((user) => user.email === email)) return false
      this.accounts.push({ email, password })
      return true
    },
    login(email: string, password: string) {
      if (
        !this.accounts.some(
          (user) => user.email === email && user.password === password
        )
      )
        return false
      this.current = email
      return true
    },
    logout() {
      this.current = ''
    }
  },
  persist: {
    afterHydrate({ store }) {
      if (!Array.isArray(store.accounts)) store.accounts = []
      store.accounts = store.accounts.filter(
        (user: User) =>
          typeof user?.email === 'string' && typeof user.password === 'string'
      )
      if (!store.accounts.some((user: User) => user.email === store.current))
        store.current = ''
    }
  }
})
