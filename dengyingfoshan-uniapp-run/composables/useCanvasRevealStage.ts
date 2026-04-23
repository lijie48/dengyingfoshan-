import { computed, ref } from 'vue'

type RevealOptions = {
  columns: number
  rows: number
  completeThreshold: number
}

export function useCanvasRevealStage(options: RevealOptions) {
  const cells = ref<boolean[]>(Array.from({ length: options.columns * options.rows }, () => false))
  const drawing = ref(false)
  const cellWidth = 1 / options.columns
  const cellHeight = 1 / options.rows

  const progress = computed(() => {
    const active = cells.value.filter(Boolean).length
    return active / cells.value.length
  })

  const completed = computed(() => progress.value >= options.completeThreshold)

  function markCell(column: number, row: number) {
    const safeColumn = Math.min(Math.max(column, 0), options.columns - 1)
    const safeRow = Math.min(Math.max(row, 0), options.rows - 1)
    const index = safeRow * options.columns + safeColumn

    cells.value[index] = true
  }

  function markBrush(x: number, y: number, stageWidth: number, stageHeight: number, radius: number) {
    const safeWidth = Math.max(stageWidth, 1)
    const safeHeight = Math.max(stageHeight, 1)
    const pieceWidth = safeWidth * cellWidth
    const pieceHeight = safeHeight * cellHeight
    const minColumn = Math.max(0, Math.floor((x - radius) / pieceWidth))
    const maxColumn = Math.min(options.columns - 1, Math.ceil((x + radius) / pieceWidth))
    const minRow = Math.max(0, Math.floor((y - radius) / pieceHeight))
    const maxRow = Math.min(options.rows - 1, Math.ceil((y + radius) / pieceHeight))

    for (let row = minRow; row <= maxRow; row += 1) {
      for (let column = minColumn; column <= maxColumn; column += 1) {
        const centerX = (column + 0.5) * pieceWidth
        const centerY = (row + 0.5) * pieceHeight
        const distanceX = centerX - x
        const distanceY = centerY - y

        if (Math.sqrt(distanceX * distanceX + distanceY * distanceY) <= radius) {
          markCell(column, row)
        }
      }
    }
  }

  function reset() {
    cells.value = Array.from({ length: options.columns * options.rows }, () => false)
    drawing.value = false
  }

  return {
    cells,
    drawing,
    progress,
    completed,
    markCell,
    markBrush,
    reset,
  }
}
