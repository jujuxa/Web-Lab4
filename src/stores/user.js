import { defineStore } from 'pinia'

export const useUserStore = defineStore('users', {
    state: () => ({ accounts: [], current: '' }),
    actions: {
        register(email, password) {
            if (this.accounts.some(user => user.email === email)) return false
            this.accounts.push({ email, password })
            return true
        },
        login(email, password) {
            if (!this.accounts.some(user => user.email === email && user.password === password)) return false
            this.current = email
            return true
        },
        logout() {
            this.current = ''
        }
    },
    persist: true
})
