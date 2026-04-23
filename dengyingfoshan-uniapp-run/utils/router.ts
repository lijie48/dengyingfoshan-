import type { AppRoute } from '@/constants/routes'

export function switchPage(url: AppRoute) {
  uni.reLaunch({ url })
}

export function pushPage(url: AppRoute, query?: Record<string, string | number>) {
  const search = query
    ? `?${Object.entries(query)
        .map(([key, value]) => `${key}=${encodeURIComponent(String(value))}`)
        .join('&')}`
    : ''

  uni.navigateTo({ url: `${url}${search}` })
}

export function backPage() {
  const pages = getCurrentPages()

  if (pages.length <= 1) {
    uni.reLaunch({ url: '/pages/home/index' })
    return
  }

  uni.navigateBack()
}
