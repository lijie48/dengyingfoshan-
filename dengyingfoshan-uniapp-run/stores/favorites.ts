import { defineStore } from 'pinia'
import { readStorage, storageKeys, writeStorage } from '@/utils/storage'

export const useFavoriteStore = defineStore('favorites', {
  state: () => ({
    itemKeys: [] as string[],
  }),
  getters: {
    has: (state) => (key: string) => state.itemKeys.includes(key),
  },
  actions: {
    hydrate() {
      this.itemKeys = readStorage<string[]>(storageKeys.favorites, [])
    },
    toggle(key: string) {
      this.itemKeys = this.itemKeys.includes(key)
        ? this.itemKeys.filter((item) => item !== key)
        : [...this.itemKeys, key]

      writeStorage(storageKeys.favorites, this.itemKeys)
    },
  },
})
