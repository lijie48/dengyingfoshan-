<script setup lang="ts">
import { computed, getCurrentInstance, reactive, ref } from 'vue'
import { onReady } from '@dcloudio/uni-app'
import BackButton from '@/components/back-button.vue'
import ProcessProgress from '@/components/process-progress.vue'
import { assets } from '@/constants/assets'
import { framePieceDefinitions } from '@/constants/diy'
import { routes } from '@/constants/routes'
import { pushPage } from '@/utils/router'

type FramePieceKey = (typeof framePieceDefinitions)[number]['key']

const instance = getCurrentInstance()
const stageRect = ref({
  left: 0,
  top: 0,
  width: 1,
  height: 1,
})
const selectedPiece = ref<FramePieceKey | null>(null)
const draggingPiece = ref<FramePieceKey | null>(null)
const cursorX = ref(0)
const cursorY = ref(0)
const cursorVisible = ref(false)
const framePlaced = reactive<Record<FramePieceKey, boolean>>({
  outline1: false,
  outline2: false,
  outline3: false,
})

const allPlaced = computed(() => framePieceDefinitions.every((piece) => framePlaced[piece.key]))
const progressValue = computed(() => (allPlaced.value ? 100 : 50))
const progressLabel = computed(() => `扎廊工序 ${progressValue.value}%`)
const draggingDefinition = computed(
  () => framePieceDefinitions.find((piece) => piece.key === draggingPiece.value) ?? null,
)
const selectedDefinition = computed(
  () => framePieceDefinitions.find((piece) => piece.key === selectedPiece.value) ?? null,
)
const cursorStyle = computed(() => ({
  left: `${cursorX.value}px`,
  top: `${cursorY.value}px`,
}))

function measureStage() {
  const query = uni.createSelectorQuery().in(instance?.proxy as any)

  query
    .select('#frame-stage-drop')
    .boundingClientRect((rect: any) => {
      if (!rect) {
        return
      }

      stageRect.value = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      }
    })
    .exec()
}

function getTouchPoint(event: any) {
  const touch = event.touches?.[0] ?? event.changedTouches?.[0]

  return {
    x: touch?.clientX ?? 0,
    y: touch?.clientY ?? 0,
  }
}

function isInsideStage(x: number, y: number) {
  return (
    x >= stageRect.value.left &&
    x <= stageRect.value.left + stageRect.value.width &&
    y >= stageRect.value.top &&
    y <= stageRect.value.top + stageRect.value.height
  )
}

function resetDrag() {
  draggingPiece.value = null
  cursorVisible.value = false
}

function placePiece(pieceKey: FramePieceKey) {
  if (framePlaced[pieceKey]) {
    return
  }

  framePlaced[pieceKey] = true

  if (selectedPiece.value === pieceKey) {
    selectedPiece.value = null
  }
}

function handlePieceClick(pieceKey: FramePieceKey) {
  if (framePlaced[pieceKey]) {
    return
  }

  selectedPiece.value = selectedPiece.value === pieceKey ? null : pieceKey
}

function handleStageTap() {
  if (!selectedPiece.value) {
    return
  }

  placePiece(selectedPiece.value)
}

function handlePieceTouchStart(pieceKey: FramePieceKey, event: any) {
  if (framePlaced[pieceKey]) {
    return
  }

  if (stageRect.value.width <= 1) {
    measureStage()
  }

  selectedPiece.value = pieceKey
  draggingPiece.value = pieceKey

  const point = getTouchPoint(event)
  cursorX.value = point.x - stageRect.value.left
  cursorY.value = point.y - stageRect.value.top
  cursorVisible.value = true
}

function handlePageTouchMove(event: any) {
  if (!draggingPiece.value) {
    return
  }

  const point = getTouchPoint(event)
  cursorX.value = point.x - stageRect.value.left
  cursorY.value = point.y - stageRect.value.top
  cursorVisible.value = isInsideStage(point.x, point.y)
}

function handlePageTouchEnd(event: any) {
  if (!draggingPiece.value) {
    return
  }

  const point = getTouchPoint(event)
  const shouldPlace = isInsideStage(point.x, point.y)
  const placedPiece = draggingPiece.value

  resetDrag()

  if (!shouldPlace) {
    return
  }

  placePiece(placedPiece)
}

function resetFrame() {
  framePlaced.outline1 = false
  framePlaced.outline2 = false
  framePlaced.outline3 = false
  selectedPiece.value = null
  resetDrag()
}

onReady(() => {
  setTimeout(() => {
    measureStage()
  }, 60)
})
</script>

<template>
  <view
    class="mobile-page diy-page"
    :style="{ backgroundImage: `url(${assets.process.frameBackground})` }"
    @touchmove="handlePageTouchMove"
    @touchend="handlePageTouchEnd"
    @touchcancel="handlePageTouchEnd"
  >
    <view class="page-scroll diy-scroll">
      <BackButton :image="assets.process.frameBack" />
      <image class="full-image" :src="assets.process.frameTitle" mode="widthFix" style="margin-top: 24rpx;" />
      <ProcessProgress :value="progressValue" :label="progressLabel" />

      <view
        id="frame-stage-drop"
        class="frame-stage glass-card"
        @touchstart.stop="handleStageTap"
      >
        <image class="frame-stage__base" :src="assets.process.framePreviewBefore" mode="widthFix" @load="measureStage" />

        <image
          v-for="piece in framePieceDefinitions"
          v-show="framePlaced[piece.key]"
          :key="piece.key"
          class="frame-stage__piece"
          :src="piece.pieceImage"
          mode="widthFix"
          :style="piece.targetStyle"
        />

        <image
          v-if="cursorVisible && draggingDefinition"
          class="frame-stage__cursor"
          :src="draggingDefinition.pieceImage"
          mode="widthFix"
          :style="cursorStyle"
        />
      </view>

      <view class="frame-toolbar glass-card">
        <text class="frame-toolbar__text">
          {{ allPlaced ? '骨架已拼装完成。' : selectedDefinition ? `已选中 ${selectedDefinition.label}，可点击灯体或拖入中间区域。` : '选择轮廓部件后，拖入灯体中心区域。' }}
        </text>
        <button class="frame-toolbar__reset" @click="resetFrame">
          <text class="frame-toolbar__reset-text">Reset</text>
        </button>
      </view>

      <view class="frame-tray glass-card">
        <button
          v-for="piece in framePieceDefinitions"
          :key="piece.key"
          class="frame-piece"
          :class="{
            'frame-piece--active': selectedPiece === piece.key,
            'frame-piece--placed': framePlaced[piece.key],
            'frame-piece--hidden': draggingPiece === piece.key,
          }"
          :disabled="framePlaced[piece.key]"
          @click="handlePieceClick(piece.key)"
          @touchstart.stop="handlePieceTouchStart(piece.key, $event)"
        >
          <image class="frame-piece__image" :src="piece.buttonImage" mode="widthFix" />
        </button>
      </view>

      <button
        class="frame-next"
        :class="{ 'frame-next--disabled': !allPlaced }"
        :disabled="!allPlaced"
        @click="pushPage(routes.diyCover)"
      >
        <image class="frame-next__image" :src="assets.process.frameNext" mode="widthFix" />
      </button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.diy-page {
  min-height: 100vh;
}

.diy-scroll {
  padding-bottom: 120rpx;
}

.frame-stage {
  position: relative;
  margin-top: 20rpx;
  overflow: hidden;
}

.frame-stage__base {
  width: 100%;
  display: block;
}

.frame-stage__piece {
  position: absolute;
}

.frame-stage__cursor {
  position: absolute;
  width: 220rpx;
  margin-left: -110rpx;
  margin-top: -110rpx;
  pointer-events: none;
  z-index: 6;
}

.frame-toolbar {
  display: flex;
  align-items: center;
  gap: 18rpx;
  margin-top: 18rpx;
  padding: 20rpx 22rpx;
}

.frame-toolbar__text {
  flex: 1;
  color: #402616;
  font-size: 24rpx;
  line-height: 1.7;
}

.frame-toolbar__reset {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 132rpx;
  height: 72rpx;
  border-radius: 999rpx;
  background: rgba(143, 31, 20, 0.1);
}

.frame-toolbar__reset-text {
  color: #8f1f14;
  font-size: 24rpx;
  font-weight: 700;
}

.frame-tray {
  display: flex;
  gap: 18rpx;
  margin-top: 18rpx;
  padding: 24rpx 18rpx;
}

.frame-piece {
  flex: 1;
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.frame-piece--active {
  transform: translateY(-8rpx);
}

.frame-piece--placed {
  opacity: 0.3;
}

.frame-piece--hidden {
  opacity: 0;
}

.frame-piece__image {
  width: 100%;
  display: block;
}

.frame-next {
  width: 100%;
  margin-top: 22rpx;
}

.frame-next--disabled {
  opacity: 0.4;
}

.frame-next__image {
  width: 100%;
  display: block;
}
</style>
