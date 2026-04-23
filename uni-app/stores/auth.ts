import { defineStore } from 'pinia'
import { readStorage, removeStorage, storageKeys, writeStorage } from '@/utils/storage'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    authenticated: false,
    phone: '',
  }),
  actions: {
    hydrate() {
      this.authenticated = readStorage<boolean>(storageKeys.authenticated, false)
    },
    login(phone: string) {
      this.phone = phone
      this.authenticated = true
      writeStorage(storageKeys.authenticated, true)
    },
    logout() {
      this.phone = ''
      this.authenticated = false
      removeStorage(storageKeys.authenticated)
    },
  },
})
