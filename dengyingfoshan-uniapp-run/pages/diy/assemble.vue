<script setup lang="ts">
import { computed, getCurrentInstance, reactive, ref } from 'vue'
import { onReady } from '@dcloudio/uni-app'
import BackButton from '@/components/back-button.vue'
import ProcessProgress from '@/components/process-progress.vue'
import { assets } from '@/constants/assets'
import {
  assemblePieceDefinitions,
  assembleTargetRegions,
  type AssembleTargetKey,
} from '@/constants/diy'
import { routes } from '@/constants/routes'
import { pushPage } from '@/utils/router'

type AssemblePieceKey = (typeof assemblePieceDefinitions)[number]['key']

const instance = getCurrentInstance()
const stageRect = ref({
  left: 0,
  top: 0,
  width: 1,
  height: 1,
})
const selectedPiece = ref<AssemblePieceKey | null>(null)
const draggingPiece = ref<AssemblePieceKey | null>(null)
const cursorX = ref(0)
const cursorY = ref(0)
const cursorVisible = ref(false)
const placedTargets = reactive<Record<AssembleTargetKey, boolean>>({
  topLeft: false,
  topRight: false,
  bottomLeft: false,
  bottomCenter: false,
})
const assembleOverlayKeys: AssembleTargetKey[] = ['topLeft', 'topRight', 'bottomLeft', 'bottomCenter']
const hint = ref('选择灯饰后，点击灯体对应区域，或直接拖拽到目标槽位。')

const progressValue = computed(() =>
  Object.values(placedTargets).every(Boolean) ? 100 : 85,
)
const progressLabel = computed(() => `装配工序 ${progressValue.value}%`)
const selectedDefinition = computed(
  () => assemblePieceDefinitions.find((piece) => piece.key === selectedPiece.value) ?? null,
)
const draggingDefinition = computed(
  () => assemblePieceDefinitions.find((piece) => piece.key === draggingPiece.value) ?? null,
)
const pieceAvailability = computed(() => ({
  piece1: !(placedTargets.topLeft && placedTargets.topRight),
  piece2: !placedTargets.bottomLeft,
  piece3: !placedTargets.bottomCenter,
  piece4: true,
}))
const completed = computed(
  () =>
    placedTargets.topLeft &&
    placedTargets.topRight &&
    placedTargets.bottomLeft &&
    placedTargets.bottomCenter,
)
const cursorStyle = computed(() => ({
  left: `${cursorX.value}px`,
  top: `${cursorY.value}px`,
}))

function measureStage() {
  const query = uni.createSelectorQuery().in(instance?.proxy as any)

  query
    .select('#assemble-figure-stage')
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

function getLocalPoint(point: { x: number; y: number }) {
  return {
    x: point.x - stageRect.value.left,
    y: point.y - stageRect.value.top,
  }
}

function getTargetByPoint(point: { x: number; y: number }) {
  if (
    point.x < stageRect.value.left ||
    point.x > stageRect.value.left + stageRect.value.width ||
    point.y < stageRect.value.top ||
    point.y > stageRect.value.top + stageRect.value.height
  ) {
    return null
  }

  const local = getLocalPoint(point)
  const x = local.x / Math.max(stageRect.value.width, 1)
  const y = local.y / Math.max(stageRect.value.height, 1)

  return (
    assembleTargetRegions.find(
      (region) => x >= region.x0 && x <= region.x1 && y >= region.y0 && y <= region.y1,
    )?.key ?? null
  )
}

function canPlaceOnTarget(pieceKey: AssemblePieceKey, targetKey: AssembleTargetKey | null) {
  if (!targetKey) {
    return false
  }

  if (pieceKey === 'piece1') {
    return targetKey === 'topLeft' || targetKey === 'topRight'
  }

  if (pieceKey === 'piece2') {
    return targetKey === 'bottomLeft'
  }

  if (pieceKey === 'piece3') {
    return targetKey === 'bottomCenter'
  }

  return false
}

function getViewportStyle(targetKey: AssembleTargetKey) {
  const region = assembleTargetRegions.find((item) => item.key === targetKey)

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

function getViewportImageStyle(targetKey: AssembleTargetKey) {
  const region = assembleTargetRegions.find((item) => item.key === targetKey)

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

function syncHint() {
  if (completed.value) {
    hint.value = '灯饰已经装配完成，可以进入成功页。'
    return
  }

  if (selectedDefinition.value) {
    hint.value = `已选中 ${selectedDefinition.value.label}，请放到对应槽位。`
    return
  }

  hint.value = '选择灯饰后，点击灯体对应区域，或直接拖拽到目标槽位。'
}

function placePiece(pieceKey: AssemblePieceKey, targetKey: AssembleTargetKey | null, mode: 'click' | 'drag') {
  if (!canPlaceOnTarget(pieceKey, targetKey) || !targetKey) {
    if (pieceKey === 'piece4') {
      hint.value = '当前这个部件在原流程里不参与装配槽位。'
    } else {
      hint.value = '当前位置不匹配，请放到对应槽位。'
    }

    if (mode === 'drag') {
      draggingPiece.value = null
      cursorVisible.value = false
    }

    return false
  }

  placedTargets[targetKey] = true

  if (pieceKey === 'piece1') {
    if (placedTargets.topLeft && placedTargets.topRight) {
      selectedPiece.value = null
    } else if (mode === 'drag') {
      selectedPiece.value = 'piece1'
    }
  } else {
    selectedPiece.value = null
  }

  draggingPiece.value = null
  cursorVisible.value = false
  syncHint()
  return true
}

function handlePieceClick(pieceKey: AssemblePieceKey) {
  if (!pieceAvailability.value[pieceKey] && pieceKey !== 'piece4') {
    return
  }

  selectedPiece.value = selectedPiece.value === pieceKey ? null : pieceKey
  syncHint()
}

function handleFigureTap(event: any) {
  if (!selectedPiece.value) {
    return
  }

  const point = getTouchPoint(event)
  placePiece(selectedPiece.value, getTargetByPoint(point), 'click')
}

function handlePieceTouchStart(pieceKey: AssemblePieceKey, event: any) {
  if (!pieceAvailability.value[pieceKey] && pieceKey !== 'piece4') {
    return
  }

  if (stageRect.value.width <= 1) {
    measureStage()
  }

  selectedPiece.value = pieceKey
  draggingPiece.value = pieceKey

  const point = getTouchPoint(event)
  const local = getLocalPoint(point)
  cursorX.value = local.x
  cursorY.value = local.y
  cursorVisible.value = true
  syncHint()
}

function handlePageTouchMove(event: any) {
  if (!draggingPiece.value) {
    return
  }

  const point = getTouchPoint(event)
  const local = getLocalPoint(point)
  cursorX.value = local.x
  cursorY.value = local.y
  cursorVisible.value = true
}

function handlePageTouchEnd(event: any) {
  if (!draggingPiece.value) {
    return
  }

  const point = getTouchPoint(event)
  placePiece(draggingPiece.value, getTargetByPoint(point), 'drag')
}

function resetAssemble() {
  placedTargets.topLeft = false
  placedTargets.topRight = false
  placedTargets.bottomLeft = false
  placedTargets.bottomCenter = false
  selectedPiece.value = null
  draggingPiece.value = null
  cursorVisible.value = false
  syncHint()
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
    :style="{ backgroundImage: `url(${assets.process.assembleBackground})` }"
    @touchmove="handlePageTouchMove"
    @touchend="handlePageTouchEnd"
    @touchcancel="handlePageTouchEnd"
  >
    <view class="page-scroll diy-scroll">
      <BackButton :image="assets.process.assembleBack" />
      <image class="full-image" :src="assets.process.assembleTitle" mode="widthFix" style="margin-top: 24rpx;" />
      <ProcessProgress :value="progressValue" :label="progressLabel" />

      <view
        id="assemble-figure-stage"
        class="assemble-stage glass-card"
        @touchstart.stop="handleFigureTap"
      >
        <image class="assemble-stage__base" :src="assets.process.assembleFigureBefore" mode="widthFix" @load="measureStage" />

        <view
          v-for="targetKey in assembleOverlayKeys"
          v-show="placedTargets[targetKey]"
          :key="targetKey"
          class="assemble-stage__overlay"
          :style="getViewportStyle(targetKey)"
        >
          <image
            class="assemble-stage__overlay-image"
            :src="assets.process.assembleFigureAfter"
            mode="aspectFill"
            :style="getViewportImageStyle(targetKey)"
          />
        </view>

        <image
          v-if="cursorVisible && draggingDefinition"
          class="assemble-stage__cursor"
          :src="draggingDefinition.cursorImage"
          mode="aspectFit"
          :style="cursorStyle"
        />
      </view>

      <view class="assemble-toolbar glass-card">
        <text class="assemble-toolbar__text">{{ hint }}</text>
        <button class="assemble-toolbar__reset" @click="resetAssemble">
          <text class="assemble-toolbar__reset-text">Reset</text>
        </button>
      </view>

      <view class="assemble-tray glass-card">
        <button
          v-for="piece in assemblePieceDefinitions"
          :key="piece.key"
          class="assemble-piece"
          :class="{
            'assemble-piece--active': selectedPiece === piece.key,
            'assemble-piece--disabled': !pieceAvailability[piece.key] && piece.key !== 'piece4',
            'assemble-piece--hidden': draggingPiece === piece.key,
          }"
          :disabled="!pieceAvailability[piece.key] && piece.key !== 'piece4'"
          @click="handlePieceClick(piece.key)"
          @touchstart.stop="handlePieceTouchStart(piece.key, $event)"
        >
          <image class="assemble-piece__image" :src="piece.buttonImage" mode="widthFix" />
        </button>
      </view>

      <button
        class="assemble-next"
        :class="{ 'assemble-next--disabled': !completed }"
        :disabled="!completed"
        @click="pushPage(routes.diySuccess)"
      >
        <image class="assemble-next__image" :src="assets.process.assembleComplete" mode="widthFix" />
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

.assemble-stage {
  position: relative;
  margin-top: 20rpx;
  overflow: hidden;
}

.assemble-stage__base {
  width: 100%;
  display: block;
}

.assemble-stage__overlay {
  position: absolute;
  overflow: hidden;
}

.assemble-stage__overlay-image {
  position: absolute;
}

.assemble-stage__cursor {
  position: absolute;
  width: 120rpx;
  height: 120rpx;
  margin-left: -30rpx;
  margin-top: -90rpx;
  pointer-events: none;
  z-index: 6;
}

.assemble-toolbar {
  display: flex;
  align-items: center;
  gap: 18rpx;
  margin-top: 18rpx;
  padding: 20rpx 22rpx;
}

.assemble-toolbar__text {
  flex: 1;
  color: #402616;
  font-size: 24rpx;
  line-height: 1.7;
}

.assemble-toolbar__reset {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 132rpx;
  height: 72rpx;
  border-radius: 999rpx;
  background: rgba(143, 31, 20, 0.1);
}

.assemble-toolbar__reset-text {
  color: #8f1f14;
  font-size: 24rpx;
  font-weight: 700;
}

.assemble-tray {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18rpx;
  margin-top: 18rpx;
  padding: 22rpx 18rpx;
}

.assemble-piece {
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.assemble-piece--active {
  transform: translateY(-8rpx);
}

.assemble-piece--disabled {
  opacity: 0.32;
}

.assemble-piece--hidden {
  opacity: 0;
}

.assemble-piece__image {
  width: 100%;
  display: block;
}

.assemble-next {
  width: 100%;
  margin-top: 22rpx;
}

.assemble-next--disabled {
  opacity: 0.4;
}

.assemble-next__image {
  width: 100%;
  display: block;
}
</style>
