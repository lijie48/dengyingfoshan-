import { computed, ref } from 'vue'

type Options = {
  panelHeight: number
  threshold?: number
  maxIndex?: number
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

export function useVerticalSnapPanels(options: Options) {
  const currentIndex = ref(0)
  const dragOffset = ref(0)
  const touching = ref(false)
  const startY = ref(0)

  const threshold = options.threshold ?? 64
  const maxIndex = options.maxIndex ?? 1

  const translateY = computed(() => -(currentIndex.value * options.panelHeight) + dragOffset.value)

  function snapTo(index: number) {
    currentIndex.value = clamp(index, 0, maxIndex)
    dragOffset.value = 0
    touching.value = false
  }

  function onTouchStart(clientY: number) {
    startY.value = clientY
    dragOffset.value = 0
    touching.value = true
  }

  function onTouchMove(clientY: number) {
    if (!touching.value) {
      return
    }

    const rawDelta = clientY - startY.value
    const blockedAtEdge =
      (currentIndex.value === 0 && rawDelta > 0) ||
      (currentIndex.value === maxIndex && rawDelta < 0)

    dragOffset.value = blockedAtEdge ? rawDelta * 0.24 : rawDelta
  }

  function onTouchEnd() {
    if (!touching.value) {
      return
    }

    if (dragOffset.value <= -threshold && currentIndex.value < maxIndex) {
      snapTo(currentIndex.value + 1)
      return
    }

    if (dragOffset.value >= threshold && currentIndex.value > 0) {
      snapTo(currentIndex.value - 1)
      return
    }

    dragOffset.value = 0
    touching.value = false
  }

  return {
    currentIndex,
    touching,
    translateY,
    snapTo,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  }
}
