export const storageKeys = {
  authenticated: 'dengyao-authenticated',
  onboardingSeen: 'dengyao-onboarding-seen',
  favorites: 'dengyao-favorites',
  signedDates: 'dengyao-signed-dates',
  audioEnabled: 'dengyao-audio-enabled',
} as const

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = uni.getStorageSync(key)

    if (value === '' || value === undefined || value === null) {
      return fallback
    }

    return value as T
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T) {
  uni.setStorageSync(key, value)
}

export function removeStorage(key: string) {
  uni.removeStorageSync(key)
}
