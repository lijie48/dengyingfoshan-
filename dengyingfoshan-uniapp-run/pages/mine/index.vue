<script setup lang="ts">
import { ref } from 'vue'
import CustomTabbar from '@/components/custom-tabbar.vue'
import ScenePopup from '@/components/scene-popup.vue'
import { assets } from '@/constants/assets'
import { mineEntries } from '@/constants/data'
import { pushPage } from '@/utils/router'

const honorVisible = ref(false)
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.mine.background})` }">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <image class="full-image" :src="assets.mine.profile" mode="widthFix" />

        <button style="width: 100%; margin-top: 18rpx;" @click="honorVisible = true">
          <image class="full-image" :src="assets.mine.honorCard" mode="widthFix" />
          <image class="full-image" :src="assets.mine.honorEntry" mode="widthFix" style="margin-top: -20rpx;" />
        </button>

        <view style="display: flex; flex-direction: column; gap: 18rpx; margin-top: 20rpx;">
          <button
            v-for="entry in mineEntries"
            :key="entry.key"
            class="glass-card"
            style="display: flex; align-items: center; gap: 20rpx; width: 100%; padding: 22rpx;"
            @click="entry.route ? pushPage(entry.route) : undefined"
          >
            <image style="width: 88rpx; height: 88rpx;" :src="entry.image" mode="aspectFit" />
            <text style="color: #402616; font-size: 30rpx; font-weight: 600;">{{ entry.title }}</text>
          </button>
        </view>
      </view>
    </scroll-view>

    <view v-if="honorVisible" class="mine-honor-mask" @click="honorVisible = false">
      <view class="mine-honor-popup" @click.stop>
        <image class="full-image" :src="assets.mine.honorPopup" mode="widthFix" />
      </view>
    </view>

    <CustomTabbar active="mine" />
  </view>
</template>

<style scoped>
.mine-honor-mask {
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(24, 13, 9, 0.48);
}

.mine-honor-popup {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 640rpx;
  transform: translate(-50%, -50%);
}

@media screen and (min-width: 768px) {
  .mine-honor-mask {
    left: 50%;
    right: auto;
    width: var(--app-frame-width);
    transform: translateX(-50%);
  }
}
</style>
