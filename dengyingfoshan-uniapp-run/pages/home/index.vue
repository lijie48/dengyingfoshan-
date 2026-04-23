<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import AudioToggle from '@/components/audio-toggle.vue'
import CustomTabbar from '@/components/custom-tabbar.vue'
import ModelViewerH5 from '@/components/model-viewer-h5.vue'
import { useVerticalSnapPanels } from '@/composables/useVerticalSnapPanels'
import { assets } from '@/constants/assets'
import { routes } from '@/constants/routes'
import { usePreferenceStore } from '@/stores/preferences'
import { pauseBackgroundAudio, playBackgroundAudio } from '@/utils/audio'
import { pushPage } from '@/utils/router'

const preferenceStore = usePreferenceStore()
const systemInfo = uni.getSystemInfoSync()
const viewportHeight = systemInfo.windowHeight || 667
const modelPreviewOpen = ref(false)

const {
  currentIndex: panelIndex,
  translateY,
  snapTo,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
} = useVerticalSnapPanels({
  panelHeight: viewportHeight,
  threshold: 64,
  maxIndex: 1,
})

const audioPlaying = computed(() => preferenceStore.audioEnabled)
const fullpageStyle = computed(() => ({
  height: `${viewportHeight * 2}px`,
  transform: `translate3d(0, ${translateY.value}px, 0)`,
}))
const panelStyle = computed(() => ({
  height: `${viewportHeight}px`,
}))

function toggleAudio() {
  const nextValue = !preferenceStore.audioEnabled
  preferenceStore.setAudioEnabled(nextValue)

  if (nextValue) {
    playBackgroundAudio('home', assets.audio.homeTrack)
  } else {
    pauseBackgroundAudio('home')
  }
}

function openModelPreview() {
  modelPreviewOpen.value = true
}

function closeModelPreview() {
  modelPreviewOpen.value = false
}

function handleTouchStart(event: TouchEvent) {
  if (modelPreviewOpen.value) {
    return
  }

  onTouchStart(event.touches[0]?.clientY ?? 0)
}

function handleTouchMove(event: TouchEvent) {
  if (modelPreviewOpen.value) {
    return
  }

  onTouchMove(event.touches[0]?.clientY ?? 0)
}

function handleTouchEnd() {
  onTouchEnd()
}

onUnmounted(() => {
  pauseBackgroundAudio('home')
})
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.home.background})` }">
    <view
      class="home-page__fullpage"
      :style="fullpageStyle"
      @touchstart="handleTouchStart"
      @touchmove.stop.prevent="handleTouchMove"
      @touchend="handleTouchEnd"
      @touchcancel="handleTouchEnd"
    >
      <view class="home-page__panel home-page__panel--hero" :style="panelStyle">
        <view class="page-scroll home-page">
          <view class="home-page__topbar">
            <view class="home-page__quick">
              <button class="home-page__quick-btn" @click="pushPage(routes.calendar)">
                <image class="home-page__quick-icon" :src="assets.home.calendarIcon" mode="aspectFit" />
              </button>
              <button class="home-page__quick-btn" @click="pushPage(routes.history)">
                <image class="home-page__quick-icon" :src="assets.home.historyIcon" mode="aspectFit" />
              </button>
            </view>

            <view class="home-page__quick">
              <button class="home-page__quick-btn" @click="pushPage(routes.category)">
                <image class="home-page__quick-icon" :src="assets.home.categoryIcon" mode="aspectFit" />
              </button>

              <AudioToggle
                :playing="audioPlaying"
                :play-icon="assets.audio.play"
                :pause-icon="assets.audio.pause"
                @toggle="toggleAudio"
              />
            </view>
          </view>

          <view class="home-page__hero glass-card">
            <image class="home-page__plate" :src="assets.home.plate" mode="widthFix" />
            <view class="home-page__model-box" @click="openModelPreview">
              <ModelViewerH5 :src="assets.home.model" :poster="assets.home.fallbackModelPoster" />
            </view>
            <button class="home-page__model-action" @click.stop="openModelPreview">Open 3D</button>
          </view>

          <button class="home-page__hint-button" @click="snapTo(1)">
            <image class="home-page__hint" :src="assets.home.scrollHint" mode="widthFix" />
          </button>
        </view>
      </view>

      <view class="home-page__panel home-page__panel--detail" :style="panelStyle">
        <view class="page-scroll home-page__detail-scroll">
          <button class="home-page__detail-back glass-card" @click="snapTo(0)">
            <text class="home-page__detail-back-text">Back</text>
          </button>

          <view class="home-page__detail glass-card">
            <image class="full-image" :src="assets.home.detailTitle" mode="widthFix" />
            <image class="full-image" :src="assets.home.detailLamp" mode="widthFix" />
            <image class="full-image" :src="assets.home.detailTags" mode="widthFix" />
            <image class="full-image" :src="assets.home.detailIntro" mode="widthFix" />
            <image class="full-image" :src="assets.home.detailFeatures" mode="widthFix" />
          </view>
        </view>
      </view>
    </view>

    <view v-if="modelPreviewOpen" class="home-page__preview-mask" @click="closeModelPreview">
      <view class="home-page__preview-panel glass-card" @click.stop>
        <button class="home-page__preview-close" @click="closeModelPreview">
          <text class="home-page__preview-close-text">Close</text>
        </button>
        <ModelViewerH5 :src="assets.home.model" :poster="assets.home.fallbackModelPoster" />
      </view>
    </view>

    <CustomTabbar v-if="panelIndex === 0 && !modelPreviewOpen" active="home" />
  </view>
</template>

<style scoped lang="scss">
.home-page__fullpage {
  transition: transform 260ms ease;
}

.home-page__panel {
  overflow: hidden;
}

.home-page__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.home-page__quick {
  display: flex;
  gap: 18rpx;
}

.home-page__quick-btn,
.home-page__quick-icon {
  width: 84rpx;
  height: 84rpx;
}

.home-page__hero {
  margin-top: 22rpx;
  padding: 24rpx;
}

.home-page__model-box {
  overflow: hidden;
  border-radius: 28rpx;
}

.home-page__plate {
  width: 82%;
  margin: 0 auto 10rpx;
}

.home-page__model-action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 84rpx;
  margin-top: 18rpx;
  border-radius: 999rpx;
  background: rgba(143, 31, 20, 0.08);
  color: #8f1f14;
  font-size: 28rpx;
}

.home-page__hint {
  width: 240rpx;
}

.home-page__hint-button {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 24rpx;
}

.home-page__detail {
  padding: 22rpx;
}

.home-page__detail-scroll {
  padding-top: 36rpx;
}

.home-page__detail-back {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 220rpx;
  height: 72rpx;
  margin-bottom: 18rpx;
}

.home-page__detail-back-text {
  color: #8f1f14;
  font-size: 26rpx;
  font-weight: 600;
}

.home-page__preview-mask {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(19, 10, 6, 0.62);
}

.home-page__preview-panel {
  position: absolute;
  left: 24rpx;
  right: 24rpx;
  top: 50%;
  transform: translateY(-50%);
  padding: 24rpx;
}

.home-page__preview-close {
  display: flex;
  justify-content: flex-end;
  width: 100%;
  margin-bottom: 12rpx;
}

.home-page__preview-close-text {
  color: #8f1f14;
  font-size: 28rpx;
  font-weight: 700;
}

@media screen and (min-width: 768px) {
  .home-page__preview-mask {
    left: 50%;
    right: auto;
    width: var(--app-frame-width);
    transform: translateX(-50%);
  }
}
</style>
