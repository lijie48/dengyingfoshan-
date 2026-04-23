<script setup lang="ts">
import { computed, getCurrentInstance, ref } from 'vue'
import { onReady } from '@dcloudio/uni-app'
import BackButton from '@/components/back-button.vue'
import ProcessProgress from '@/components/process-progress.vue'
import { useCanvasRevealStage } from '@/composables/useCanvasRevealStage'
import { assets } from '@/constants/assets'
import { diyCanvasConfig } from '@/constants/diy'
import { routes } from '@/constants/routes'
import { pushPage } from '@/utils/router'

const instance = getCurrentInstance()
const designGridStep = diyCanvasConfig.design.gridSize
const designColumns = Math.ceil(diyCanvasConfig.design.width / designGridStep)
const designRows = Math.ceil(diyCanvasConfig.design.height / designGridStep)
const stageRect = ref({
  left: 0,
  top: 0,
  width: 1,
  height: 1,
})
const brushEnabled = ref(true)
const cursorX = ref(0)
const cursorY = ref(0)
const cursorVisible = ref(false)

const { cells, drawing, progress, completed, markBrush, reset } = useCanvasRevealStage({
  columns: designColumns,
  rows: designRows,
  completeThreshold: diyCanvasConfig.design.completeThreshold,
})

const progressPercent = computed(() => Math.round(progress.value * 100))
const progressLabel = computed(() => `设计工序 ${progressPercent.value}%`)
const brushButtonImage = computed(() =>
  brushEnabled.value ? assets.process.designBrushActive : assets.process.designBrushIdle,
)
const cursorStyle = computed(() => ({
  left: `${cursorX.value}px`,
  top: `${cursorY.value}px`,
}))

function getCellStyle(index: number) {
  const column = index % designColumns
  const row = Math.floor(index / designColumns)

  return {
    backgroundImage: `url(${assets.process.designPaperAfter})`,
    backgroundPosition: `${(column / Math.max(designColumns - 1, 1)) * 100}% ${(row / Math.max(designRows - 1, 1)) * 100}%`,
    backgroundSize: `${designColumns * 100}% ${designRows * 100}%`,
    height: `${100 / designRows}%`,
    left: `${(column / designColumns) * 100}%`,
    top: `${(row / designRows) * 100}%`,
    width: `${100 / designColumns}%`,
  }
}

function measureStage() {
  const query = uni.createSelectorQuery().in(instance?.proxy as any)

  query
    .select('#design-reveal-stage')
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

function toggleBrush() {
  brushEnabled.value = !brushEnabled.value

  if (!brushEnabled.value) {
    drawing.value = false
    cursorVisible.value = false
  }
}

function handleReset() {
  reset()
  cursorVisible.value = false
}

function getTouchPoint(event: any) {
  const touch = event.touches?.[0] ?? event.changedTouches?.[0]

  return {
    x: touch?.clientX ?? 0,
    y: touch?.clientY ?? 0,
  }
}

function revealFromEvent(event: any) {
  const point = getTouchPoint(event)
  const localX = point.x - stageRect.value.left
  const localY = point.y - stageRect.value.top

  if (
    localX < 0 ||
    localY < 0 ||
    localX > stageRect.value.width ||
    localY > stageRect.value.height
  ) {
    return
  }

  cursorX.value = localX
  cursorY.value = localY
  cursorVisible.value = true

  const displayBrushRadius =
    (diyCanvasConfig.design.brushRadius / diyCanvasConfig.design.width) * stageRect.value.width

  markBrush(localX, localY, stageRect.value.width, stageRect.value.height, displayBrushRadius)
}

function handleStageStart(event: any) {
  if (!brushEnabled.value) {
    return
  }

  if (stageRect.value.width <= 1) {
    measureStage()
  }

  drawing.value = true
  revealFromEvent(event)
}

function handleStageMove(event: any) {
  if (!brushEnabled.value || !drawing.value) {
    return
  }

  revealFromEvent(event)
}

function handleStageEnd() {
  drawing.value = false
  cursorVisible.value = false
}

onReady(() => {
  setTimeout(() => {
    measureStage()
  }, 60)
})
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.process.designBackground})` }">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll design-scroll">
        <BackButton />
        <image class="full-image" :src="assets.process.designTitle" mode="widthFix" style="margin-top: 24rpx;" />
        <ProcessProgress :value="progressPercent" :label="progressLabel" />

        <view class="design-toolbar glass-card">
          <button class="design-toolbar__button" @click="toggleBrush">
            <image class="design-toolbar__button-image" :src="brushButtonImage" mode="widthFix" />
          </button>
          <image class="design-toolbar__prompt" :src="assets.process.designPrompt" mode="widthFix" />
          <button class="design-toolbar__reset" @click="handleReset">
            <text class="design-toolbar__reset-text">Reset</text>
          </button>
        </view>

        <view
          id="design-reveal-stage"
          class="design-stage glass-card"
          @touchstart="handleStageStart"
          @touchmove="handleStageMove"
          @touchend="handleStageEnd"
          @touchcancel="handleStageEnd"
        >
          <image class="design-stage__base" :src="assets.process.designPaperBefore" mode="widthFix" @load="measureStage" />

          <view class="design-stage__overlay">
            <view
              v-for="(visible, index) in cells"
              :key="index"
              class="design-stage__cell"
              :class="{ 'design-stage__cell--visible': visible }"
              :style="getCellStyle(index)"
            />
          </view>

          <image
            v-if="cursorVisible && brushEnabled"
            class="design-stage__cursor"
            :style="cursorStyle"
            :src="assets.process.designBrushCursor"
            mode="aspectFit"
          />
        </view>

        <button
          class="design-next"
          :class="{ 'design-next--disabled': !completed }"
          :disabled="!completed"
          @click="pushPage(routes.diyFrame)"
        >
          <image class="design-next__image" :src="assets.process.designNext" mode="widthFix" />
        </button>
      </view>
    </scroll-view>
  </view>
</template>

<style scoped lang="scss">
.design-scroll {
  padding-bottom: 140rpx;
}

.design-toolbar {
  display: flex;
  align-items: center;
  gap: 18rpx;
  margin-top: 20rpx;
  padding: 20rpx;
}

.design-toolbar__button {
  width: 116rpx;
  flex: 0 0 auto;
}

.design-toolbar__button-image {
  width: 100%;
  display: block;
}

.design-toolbar__prompt {
  flex: 1;
  min-width: 0;
}

.design-toolbar__reset {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 132rpx;
  height: 76rpx;
  border-radius: 999rpx;
  background: rgba(143, 31, 20, 0.1);
}

.design-toolbar__reset-text {
  color: #8f1f14;
  font-size: 24rpx;
  font-weight: 700;
}

.design-stage {
  position: relative;
  margin-top: 20rpx;
  overflow: hidden;
}

.design-stage__base {
  width: 100%;
  display: block;
}

.design-stage__overlay {
  position: absolute;
  inset: 0;
}

.design-stage__cell {
  position: absolute;
  opacity: 0;
  transition: opacity 80ms linear;
}

.design-stage__cell--visible {
  opacity: 1;
}

.design-stage__cursor {
  position: absolute;
  width: 110rpx;
  height: 110rpx;
  margin-left: -28rpx;
  margin-top: -90rpx;
  pointer-events: none;
}

.design-next {
  width: 100%;
  margin-top: 24rpx;
}

.design-next--disabled {
  opacity: 0.42;
}

.design-next__image {
  width: 100%;
  display: block;
}
</style>
