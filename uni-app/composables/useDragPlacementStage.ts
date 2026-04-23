import { computed, ref } from 'vue'

export type PlacementTarget = {
  key: string
  x: number
  y: number
  width: number
  height: number
}

export function useDragPlacementStage(targets: PlacementTarget[]) {
  const activePiece = ref<string | null>(null)
  const placedKeys = ref<string[]>([])

  const finished = computed(() => placedKeys.value.length >= targets.length)

  function begin(pieceKey: string) {
    activePiece.value = pieceKey
  }

  function hitTest(x: number, y: number) {
    return targets.find((target) => {
      const insideX = x >= target.x && x <= target.x + target.width
      const insideY = y >= target.y && y <= target.y + target.height
      return insideX && insideY
    })
  }

  function place(targetKey: string) {
    if (!placedKeys.value.includes(targetKey)) {
      placedKeys.value.push(targetKey)
    }
    activePiece.value = null
  }

  function reset() {
    activePiece.value = null
    placedKeys.value = []
  }

  return {
    activePiece,
    placedKeys,
    finished,
    begin,
    hitTest,
    place,
    reset,
  }
}
