<script setup lang="ts">
import { computed, getCurrentInstance, reactive, ref } from 'vue'
import { onReady } from '@dcloudio/uni-app'
import BackButton from '@/components/back-button.vue'
import ProcessProgress from '@/components/process-progress.vue'
import { assets } from '@/constants/assets'
import {
  coverPatternPieceDefinitions,
  coverPatternTargetRegions,
  type CoverPatternTargetKey,
} from '@/constants/diy'
import { routes } from '@/constants/routes'
import { pushPage } from '@/utils/router'

type PatternPieceKey = (typeof coverPatternPieceDefinitions)[number]['key']

const instance = getCurrentInstance()
const stageRect = ref({
  left: 0,
  top: 0,
  width: 1,
  height: 1,
})
const selectedPiece = ref<PatternPieceKey | null>(null)
const draggingPiece = ref<PatternPieceKey | null>(null)
const cursorX = ref(0)
const cursorY = ref(0)
const cursorVisible = ref(false)
const usedPieces = reactive<Record<PatternPieceKey, boolean>>({
  pattern1: false,
  pattern2: false,
  pattern3: false,
  pattern4: false,
})
const placedSides = reactive<Record<CoverPatternTargetKey, boolean>>({
  left: false,
  right: false,
})
const patternTargetKeys: CoverPatternTargetKey[] = ['left', 'right']

const completed = computed(() => placedSides.left && placedSides.right)
const progressValue = computed(() => (completed.value ? 100 : 75))
const progressLabel = computed(() => `图案粘贴 ${progressValue.value}%`)
const selectedDefinition = computed(
  () => coverPatternPieceDefinitions.find((piece) => piece.key === selectedPiece.value) ?? null,
)
const draggingDefinition = computed(
  () => coverPatternPieceDefinitions.find((piece) => piece.key === draggingPiece.value) ?? null,
)
const cursorStyle = computed(() => ({
  left: `${cursorX.value}px`,
  top: `${cursorY.value}px`,
}))

function measureStage() {
  const query = uni.createSelectorQuery().in(instance?.proxy as any)

  query
    .select('#pattern-figure-stage')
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

function getPointInStage(point: { x: number; y: number }) {
  return {
    x: point.x - stageRect.value.left,
    y: point.y - stageRect.value.top,
  }
}

function getDropSide(point: { x: number; y: number }) {
  if (
    point.x < stageRect.value.left ||
    point.x > stageRect.value.left + stageRect.value.width ||
    point.y < stageRect.value.top ||
    point.y > stageRect.value.top + stageRect.value.height
  ) {
    return null
  }

  const local = getPointInStage(point)
  return local.x < stageRect.value.width / 2 ? 'left' : 'right'
}

function getViewportStyle(targetKey: CoverPatternTargetKey) {
  const region = coverPatternTargetRegions.find((item) => item.key === targetKey)

  if (!region) {
    return {}
  }

  return {
    height: `${(region.y1 - region.y0) * 100}%`,
    left: `${region.x0 * 100}%`,
    top: `${region.y0 * 100}%`,
    width: `${(region.x1 - region.x0) * 100}%`,
  }
}

function getViewportImageStyle(targetKey: CoverPatternTargetKey) {
  const region = coverPatternTargetRegions.find((item) => item.key === targetKey)

  if (!region) {
    return {}
  }

  const widthRatio = region.x1 - region.x0
  const heightRatio = region.y1 - region.y0

  return {
    height: `${100 / heightRatio}%`,
    left: `-${(region.x0 / widthRatio) * 100}%`,
    top: `-${(region.y0 / heightRatio) * 100}%`,
    width: `${100 / widthRatio}%`,
  }
}

function placePiece(pieceKey: PatternPieceKey, side: CoverPatternTargetKey | null) {
  if (!side || placedSides[side] || usedPieces[pieceKey]) {
    return false
  }

  placedSides[side] = true
  usedPieces[pieceKey] = true

  if (selectedPiece.value === pieceKey) {
    selectedPiece.value = null
  }

  return true
}

function handlePieceClick(pieceKey: PatternPieceKey) {
  if (usedPieces[pieceKey]) {
    return
  }

  selectedPiece.value = selectedPiece.value === pieceKey ? null : pieceKey
}

function handleFigureTap(event: any) {
  if (!selectedPiece.value) {
    return
  }

  const point = getTouchPoint(event)
  placePiece(selectedPiece.value, getDropSide(point))
}

function handlePieceTouchStart(pieceKey: PatternPieceKey, event: any) {
  if (usedPieces[pieceKey]) {
    return
  }

  if (stageRect.value.width <= 1) {
    measureStage()
  }

  selectedPiece.value = pieceKey
  draggingPiece.value = pieceKey

  const point = getTouchPoint(event)
  const local = getPointInStage(point)
  cursorX.value = local.x
  cursorY.value = local.y
  cursorVisible.value = true
}

function handlePageTouchMove(event: any) {
  if (!draggingPiece.value) {
    return
  }

  const point = getTouchPoint(event)
  const local = getPointInStage(point)
  cursorX.value = local.x
  cursorY.value = local.y
  cursorVisible.value = !!getDropSide(point)
}

function handlePageTouchEnd(event: any) {
  if (!draggingPiece.value) {
    return
  }

  const point = getTouchPoint(event)
  const pieceKey = draggingPiece.value

  draggingPiece.value = null
  cursorVisible.value = false

  placePiece(pieceKey, getDropSide(point))
}

function resetPattern() {
  usedPieces.pattern1 = false
  usedPieces.pattern2 = false
  usedPieces.pattern3 = false
  usedPieces.pattern4 = false
  placedSides.left = false
  placedSides.right = false
  selectedPiece.value = null
  draggingPiece.value = null
  cursorVisible.value = false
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
    :style="{ backgroundImage: `url(${assets.process.patternBackground})` }"
    @touchmove="handlePageTouchMove"
    @touchend="handlePageTouchEnd"
    @touchcancel="handlePageTouchEnd"
  >
    <view class="page-scroll diy-scroll">
      <BackButton :image="assets.process.patternBack" />
      <image class="full-image" :src="assets.process.patternTitle" mode="widthFix" style="margin-top: 24rpx;" />
      <ProcessProgress :value="progressValue" :label="progressLabel" />

      <view
        id="pattern-figure-stage"
        class="pattern-stage glass-card"
        @touchstart.stop="handleFigureTap"
      >
        <image class="pattern-stage__base" :src="assets.process.patternFigure" mode="widthFix" @load="measureStage" />

        <view
          v-for="targetKey in patternTargetKeys"
          v-show="placedSides[targetKey]"
          :key="targetKey"
          class="pattern-stage__overlay"
          :style="getViewportStyle(targetKey)"
        >
          <image
            class="pattern-stage__overlay-image"
            :src="assets.process.patternFinishedFigure"
            mode="aspectFill"
            :style="getViewportImageStyle(targetKey)"
          />
        </view>

        <image
          v-if="cursorVisible && draggingDefinition"
          class="pattern-stage__cursor"
          :src="draggingDefinition.cursorImage"
          mode="aspectFit"
          :style="cursorStyle"
        />
      </view>

      <view class="pattern-toolbar glass-card">
        <text class="pattern-toolbar__text">
          {{ completed ? '左右两侧图案都已完成。' : selectedDefinition ? `已选中 ${selectedDefinition.label}，可点击灯面左右区域或拖拽放置。` : '选择图案后，点击灯面左右区域，或直接拖拽到对应区域。' }}
        </text>
        <button class="pattern-toolbar__reset" @click="resetPattern">
          <text class="pattern-toolbar__reset-text">Reset</text>
        </button>
      </view>

      <view class="pattern-tray glass-card">
        <button
          v-for="piece in coverPatternPieceDefinitions"
          :key="piece.key"
          class="pattern-piece"
          :class="{
            'pattern-piece--active': selectedPiece === piece.key,
            'pattern-piece--used': usedPieces[piece.key],
            'pattern-piece--hidden': draggingPiece === piece.key,
          }"
          :disabled="usedPieces[piece.key]"
          @click="handlePieceClick(piece.key)"
          @touchstart.stop="handlePieceTouchStart(piece.key, $event)"
        >
          <image class="pattern-piece__image" :src="piece.buttonImage" mode="widthFix" />
        </button>
      </view>

      <button
        class="pattern-next"
        :class="{ 'pattern-next--disabled': !completed }"
        :disabled="!completed"
        @click="pushPage(routes.diyAssemble)"
      >
        <image class="pattern-next__image" :src="assets.process.patternNext" mode="widthFix" />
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

.pattern-stage {
  position: relative;
  margin-top: 20rpx;
  overflow: hidden;
}

.pattern-stage__base {
  width: 100%;
  display: block;
}

.pattern-stage__overlay {
  position: absolute;
  overflow: hidden;
}

.pattern-stage__overlay-image {
  position: absolute;
}

.pattern-stage__cursor {
  position: absolute;
  width: 120rpx;
  height: 120rpx;
  margin-left: -30rpx;
  margin-top: -90rpx;
  pointer-events: none;
  z-index: 6;
}

.pattern-toolbar {
  display: flex;
  align-items: center;
  gap: 18rpx;
  margin-top: 18rpx;
  padding: 20rpx 22rpx;
}

.pattern-toolbar__text {
  flex: 1;
  color: #402616;
  font-size: 24rpx;
  line-height: 1.7;
}

.pattern-toolbar__reset {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 132rpx;
  height: 72rpx;
  border-radius: 999rpx;
  background: rgba(143, 31, 20, 0.1);
}

.pattern-toolbar__reset-text {
  color: #8f1f14;
  font-size: 24rpx;
  font-weight: 700;
}

.pattern-tray {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18rpx;
  margin-top: 18rpx;
  padding: 22rpx 18rpx;
}

.pattern-piece {
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.pattern-piece--active {
  transform: translateY(-8rpx);
}

.pattern-piece--used {
  opacity: 0.3;
}

.pattern-piece--hidden {
  opacity: 0;
}

.pattern-piece__image {
  width: 100%;
  display: block;
}

.pattern-next {
  width: 100%;
  margin-top: 22rpx;
}

.pattern-next--disabled {
  opacity: 0.4;
}

.pattern-next__image {
  width: 100%;
  display: block;
}
</style>
