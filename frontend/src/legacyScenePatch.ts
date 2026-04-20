const FESTIVAL_TRACK_WIDTH = 4.2
const FESTIVAL_MAX_PAN_PERCENT = 76.2
const FESTIVAL_PATCH_FLAG = 'festivalPanBound'
const FESTIVAL_STYLE_ID = 'festival-pan-override'

type FestivalState = {
  active: boolean
  startX: number
  startPercent: number
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function ensureFestivalStyles() {
  if (document.getElementById(FESTIVAL_STYLE_ID)) {
    return
  }

  const style = document.createElement('style')
  style.id = FESTIVAL_STYLE_ID
  style.textContent = `
    .scene-pan-track {
      animation: none !important;
      will-change: transform;
    }

    .scene-festival-stage {
      cursor: grab;
      touch-action: pan-y;
      user-select: none;
    }

    .scene-festival-stage:active {
      cursor: grabbing;
    }
  `

  document.head.appendChild(style)
}

function bindFestivalPan(stage: HTMLElement) {
  if (stage.dataset[FESTIVAL_PATCH_FLAG] === 'true') {
    return
  }

  const track = stage.querySelector<HTMLElement>('.scene-pan-track')

  if (!track) {
    return
  }

  const state: FestivalState = {
    active: false,
    startX: 0,
    startPercent: 0,
  }

  let panPercent = 0

  const applyPan = (nextPercent: number) => {
    panPercent = clamp(nextPercent, 0, FESTIVAL_MAX_PAN_PERCENT)
    track.style.transform = `translateX(-${panPercent}%)`
  }

  const startPan = (clientX: number) => {
    state.active = true
    state.startX = clientX
    state.startPercent = panPercent
  }

  const movePan = (clientX: number) => {
    if (!state.active) {
      return
    }

    const stageWidth = stage.clientWidth

    if (!stageWidth) {
      return
    }

    const deltaPercent = ((state.startX - clientX) / (stageWidth * FESTIVAL_TRACK_WIDTH)) * 100
    applyPan(state.startPercent + deltaPercent)
  }

  const endPan = () => {
    state.active = false
  }

  applyPan(0)

  stage.addEventListener('touchstart', (event) => {
    const touch = event.touches[0] ?? event.changedTouches[0]

    if (!touch) {
      return
    }

    startPan(touch.clientX)
  })

  stage.addEventListener(
    'touchmove',
    (event) => {
      const touch = event.touches[0] ?? event.changedTouches[0]

      if (!touch) {
        return
      }

      movePan(touch.clientX)
      event.preventDefault()
    },
    { passive: false },
  )

  stage.addEventListener('touchend', endPan)
  stage.addEventListener('touchcancel', endPan)

  stage.addEventListener('mousedown', (event) => {
    startPan(event.clientX)
  })

  stage.addEventListener('mousemove', (event) => {
    movePan(event.clientX)
  })

  stage.addEventListener('mouseup', endPan)
  stage.addEventListener('mouseleave', endPan)

  stage.dataset[FESTIVAL_PATCH_FLAG] = 'true'
}

function scanFestivalStage(root: ParentNode = document) {
  const stages = root.querySelectorAll<HTMLElement>('.scene-festival-stage')
  stages.forEach(bindFestivalPan)
}

export function installLegacyScenePatch() {
  ensureFestivalStyles()
  scanFestivalStage()

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) {
          return
        }

        if (node.matches('.scene-festival-stage')) {
          bindFestivalPan(node)
          return
        }

        scanFestivalStage(node)
      })
    }
  })

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  })
}
