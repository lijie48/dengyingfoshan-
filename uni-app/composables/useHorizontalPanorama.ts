import { computed, ref } from 'vue'

type Options = {
  trackWidthRatio: number
  maxPanPercent: number
  viewportWidth: number
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

export function useHorizontalPanorama(options: Options) {
  const panPercent = ref(0)
  const dragging = ref(false)
  const startX = ref(0)
  const startPercent = ref(0)

  const transform = computed(() => `translateX(-${panPercent.value}%)`)

  function onTouchStart(clientX: number) {
    dragging.value = true
    startX.value = clientX
    startPercent.value = panPercent.value
  }

  function onTouchMove(clientX: number) {
    if (!dragging.value || !options.viewportWidth) {
      return
    }

    const deltaPercent =
      ((startX.value - clientX) / (options.viewportWidth * options.trackWidthRatio)) * 100

    panPercent.value = clamp(startPercent.value + deltaPercent, 0, options.maxPanPercent)
  }

  function onTouchEnd() {
    dragging.value = false
  }

  return {
    panPercent,
    transform,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  }
}
