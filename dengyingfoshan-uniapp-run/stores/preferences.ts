import { defineStore } from 'pinia'
import { readStorage, storageKeys, writeStorage } from '@/utils/storage'

export const usePreferenceStore = defineStore('preferences', {
  state: () => ({
    audioEnabled: true,
    signedDates: [] as string[],
  }),
  actions: {
    hydrate() {
      this.audioEnabled = readStorage<boolean>(storageKeys.audioEnabled, true)
      this.signedDates = readStorage<string[]>(storageKeys.signedDates, [])
    },
    setAudioEnabled(value: boolean) {
      this.audioEnabled = value
      writeStorage(storageKeys.audioEnabled, value)
    },
    toggleSignedDate(dateKey: string) {
      this.signedDates = this.signedDates.includes(dateKey)
        ? this.signedDates
        : [...this.signedDates, dateKey]

      writeStorage(storageKeys.signedDates, this.signedDates)
    },
  },
})
