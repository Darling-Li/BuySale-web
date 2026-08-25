import { defineStore } from 'pinia'
import { tradeApi } from '../api/trade'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loaded: false
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
    isAdmin: (state) => Boolean(state.user?.admin),
    isSuperAdmin: (state) => Boolean(state.user?.roles?.includes('SUPER_ADMIN')),
    roleLabel: (state) => state.user?.roles?.includes('SUPER_ADMIN') ? '超级管理员' : state.user?.admin ? '管理员' : '普通角色'
  },
  actions: {
    async login(username, password, adminDeviceToken) {
      this.user = await tradeApi.login({ username, password }, adminDeviceToken)
      this.loaded = true
      return this.user
    },
    async loadMe() {
      this.user = await tradeApi.me()
      this.loaded = true
      return this.user
    },
    markGuest() {
      this.user = null
      this.loaded = true
    },
    async logout() {
      try {
        await tradeApi.logout()
      } finally {
        this.markGuest()
      }
    }
  }
})
