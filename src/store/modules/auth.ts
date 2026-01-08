import { defineStore } from 'pinia'

interface AuthState {
  token: string | null
  user: { name: string; email: string } | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    token: null,
    user: null,
  }),
  actions: {
    login(token: string, user: { name: string; email: string }) {
      this.token = token
      this.user = user
    },
    logout() {
      this.token = null
      this.user = null
    },
  },
})
