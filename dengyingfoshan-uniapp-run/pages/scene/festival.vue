<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import AudioToggle from '@/components/audio-toggle.vue'
import BackButton from '@/components/back-button.vue'
import { useHorizontalPanorama } from '@/composables/useHorizontalPanorama'
import { assets } from '@/constants/assets'
import { usePreferenceStore } from '@/stores/preferences'
import { pauseBackgroundAudio, playBackgroundAudio, playEffect } from '@/utils/audio'

const preferenceStore = usePreferenceStore()
preferenceStore.hydrate()

const popupVisible = ref(false)
const systemInfo = uni.getSystemInfoSync()
const viewportWidth = systemInfo.windowWidth || 375
const { transform, onTouchStart, onTouchMove, onTouchEnd } = useHorizontalPanorama({
  trackWidthRatio: 4.2,
  maxPanPercent: 76.2,
  viewportWidth,
})

const audioPlaying = computed(() => preferenceStore.audioEnabled)

function toggleAudio() {
  const nextValue = !preferenceStore.audioEnabled
  preferenceStore.setAudioEnabled(nextValue)

  if (nextValue) {
    playBackgroundAudio('scene', assets.audio.sceneTrack)
  } else {
    pauseBackgroundAudio('scene')
  }
}

function openPopup() {
  popupVisible.value = true
  if (preferenceStore.audioEnabled) {
    playEffect(assets.audio.scenePopupTrack)
  }
}

function handleTouchStart(event: TouchEvent) {
  onTouchStart(event.touches[0]?.clientX ?? 0)
}

function handleTouchMove(event: TouchEvent) {
  onTouchMove(event.touches[0]?.clientX ?? 0)
}

onUnmounted(() => {
  pauseBackgroundAudio('scene')
})
</script>

<template>
  <view class="mobile-page" style="background: #1d120e;">
    <view class="page-scroll" style="padding-bottom: calc(36rpx + env(safe-area-inset-bottom));">
      <view style="display: flex; align-items: center; justify-content: space-between;">
        <BackButton :image="assets.scene.festivalBack" />
        <image :src="assets.scene.festivalTitle" mode="widthFix" style="width: 220rpx;" />
        <AudioToggle :playing="audioPlaying" :play-icon="assets.audio.play" :pause-icon="assets.audio.pause" @toggle="toggleAudio" />
      </view>

      <view
        class="festival-stage glass-card"
        @touchstart="handleTouchStart"
        @touchmove.stop.prevent="handleTouchMove"
        @touchend="onTouchEnd"
        @touchcancel="onTouchEnd"
      >
        <view class="festival-stage__track" :style="{ transform }">
          <image class="festival-stage__layer" :src="assets.scene.festivalBackground" mode="aspectFill" />
          <image class="festival-stage__layer" :src="assets.scene.festivalOverlay" mode="aspectFill" />
          <button
            class="festival-stage__hotspot"
            @click="openPopup"
          >
            <image :src="assets.scene.festivalHotspot" mode="aspectFit" class="festival-stage__hotspot-image" />
          </button>
        </view>
      </view>
    </view>

    <view v-if="popupVisible" class="festival-popup-mask" @click="popupVisible = false">
      <view class="festival-popup" @click.stop>
        <image class="festival-popup__panel" :src="assets.scene.festivalPopup" mode="widthFix" />
        <button class="festival-popup__close" @click="popupVisible = false">
          <image class="festival-popup__close-image" :src="assets.scene.festivalClose" mode="aspectFit" />
        </button>
      </view>
    </view>
  </view>
</template>

<style scoped>
.festival-stage {
  position: relative;
  margin-top: 24rpx;
  overflow: hidden;
  height: 960rpx;
}

.festival-stage__track {
  position: relative;
  width: 420%;
  height: 100%;
  transition: transform 40ms linear;
}

.festival-stage__layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.festival-stage__hotspot {
  position: absolute;
  left: 50.6%;
  top: 41%;
  width: 160rpx;
  height: 160rpx;
  border-radius: 80rpx;
  background: rgba(255, 224, 148, 0.22);
}

.festival-stage__hotspot-image {
  width: 100%;
  height: 100%;
}

.festival-popup-mask {
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(21, 10, 6, 0.52);
}

.festival-popup {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 620rpx;
  transform: translate(-50%, -50%);
}

.festival-popup__panel {
  width: 100%;
  display: block;
}

.festival-popup__close {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 68rpx;
  height: 68rpx;
}

.festival-popup__close-image {
  width: 68rpx;
  height: 68rpx;
}

@media screen and (min-width: 768px) {
  .festival-popup-mask {
    left: 50%;
    right: auto;
    width: var(--app-frame-width);
    transform: translateX(-50%);
  }
}
</style>
