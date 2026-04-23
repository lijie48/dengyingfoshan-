<script setup lang="ts">
import { onMounted } from 'vue'
import BackButton from '@/components/back-button.vue'
import { assets } from '@/constants/assets'
import { playEffect } from '@/utils/audio'

onMounted(() => {
  playEffect(assets.audio.diySuccessTrack)
})
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.process.successBackground})` }">
    <view class="page-scroll">
      <BackButton :image="assets.process.successBack" />
      <view class="glass-card" style="margin-top: 24rpx; padding: 32rpx; text-align: center;">
        <image class="full-image" :src="assets.process.successLantern" mode="widthFix" />
        <image class="full-image" :src="assets.process.successTitle" mode="widthFix" />
        <text style="display: block; margin-top: 22rpx; color: rgba(64,38,22,0.78); font-size: 28rpx; line-height: 1.8;">
          制作成功页已独立成页，后续只需把现有成品展示、保存分享按钮和成功音效素材逐项替换进来。
        </text>
        <view style="display: flex; gap: 18rpx; margin-top: 24rpx;">
          <button style="flex: 1;">
            <image class="full-image" :src="assets.process.successSave" mode="widthFix" />
          </button>
          <button style="flex: 1;">
            <image class="full-image" :src="assets.process.successShare" mode="widthFix" />
          </button>
        </view>
      </view>
    </view>
  </view>
</template>
