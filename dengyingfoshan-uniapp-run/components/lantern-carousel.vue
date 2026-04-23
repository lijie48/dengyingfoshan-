<script setup lang="ts">
import { computed, ref } from 'vue'

type LanternItem = {
  key: string
  name: string
  image: string
}

const props = defineProps<{
  items: ReadonlyArray<LanternItem>
  current: number
}>()

const emit = defineEmits<{
  change: [number]
}>()

const dragStartX = ref(0)
const dragOffsetX = ref(0)
const moved = ref(false)
const touching = ref(false)

const stageStyle = computed(() => ({
  cursor: touching.value ? 'grabbing' : 'grab',
}))

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function wrapIndex(index: number) {
  const total = props.items.length

  if (!total) {
    return 0
  }

  return (index + total) % total
}

function getTouchX(event: TouchEvent) {
  return event.touches[0]?.clientX ?? event.changedTouches[0]?.clientX ?? 0
}

function updateCurrent(index: number) {
  emit('change', wrapIndex(index))
}

function getSlideStyle(index: number) {
  const relativeOffset = index - props.current + dragOffsetX.value / 220
  const distance = Math.abs(relativeOffset)
  const translateX = relativeOffset * 236
  const translateY = distance * 8
  const scale = clamp(1 - distance * 0.3, 0.5, 1.06)
  const opacity = clamp(1 - distance * 0.34, 0.18, 1)
  const zIndex = Math.max(1, 10 - Math.round(distance * 3))

  return {
    opacity: opacity.toFixed(3),
    transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale.toFixed(3)})`,
    zIndex,
  }
}

function handleTouchStart(event: TouchEvent) {
  dragStartX.value = getTouchX(event)
  dragOffsetX.value = 0
  moved.value = false
  touching.value = true
}

function handleTouchMove(event: TouchEvent) {
  if (!touching.value) {
    return
  }

  dragOffsetX.value = getTouchX(event) - dragStartX.value

  if (Math.abs(dragOffsetX.value) > 10) {
    moved.value = true
  }
}

function finishDrag() {
  if (!touching.value) {
    return
  }

  if (dragOffsetX.value <= -68) {
    updateCurrent(props.current + 1)
  } else if (dragOffsetX.value >= 68) {
    updateCurrent(props.current - 1)
  }

  dragOffsetX.value = 0
  touching.value = false

  setTimeout(() => {
    moved.value = false
  }, 0)
}

function handleSlideClick(index: number) {
  if (moved.value || index === props.current) {
    return
  }

  updateCurrent(index)
}
</script>

<template>
  <view
    class="lantern-carousel"
    :style="stageStyle"
    @touchstart="handleTouchStart"
    @touchmove="handleTouchMove"
    @touchend="finishDrag"
    @touchcancel="finishDrag"
  >
    <view class="lantern-carousel__track">
      <button
        v-for="(item, index) in props.items"
        :key="item.key"
        class="lantern-carousel__slide"
        :class="{ 'lantern-carousel__slide--active': index === props.current }"
        :style="getSlideStyle(index)"
        @click="handleSlideClick(index)"
      >
        <image class="lantern-carousel__image" :src="item.image" mode="aspectFit" />
      </button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.lantern-carousel {
  position: relative;
  width: 100%;
  height: 580rpx;
  overflow: hidden;
  user-select: none;
}

.lantern-carousel__track {
  position: relative;
  width: 100%;
  height: 100%;
}

.lantern-carousel__slide {
  position: absolute;
  top: 18rpx;
  left: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 420rpx;
  height: 520rpx;
  margin-left: -210rpx;
  transform-origin: center center;
  transition:
    transform 220ms ease,
    opacity 220ms ease;
}

.lantern-carousel__slide--active {
  transition-duration: 180ms;
}

.lantern-carousel__image {
  width: 100%;
  height: 100%;
}
</style>
