<script setup lang="ts">
import BackButton from '@/components/back-button.vue'
import ProcessProgress from '@/components/process-progress.vue'
import { assets } from '@/constants/assets'
import { diyCanvasConfig } from '@/constants/diy'
import { routes } from '@/constants/routes'
import { pushPage } from '@/utils/router'
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.process.coverBackground})` }">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <BackButton />
        <image class="full-image" :src="assets.process.coverTitle" mode="widthFix" style="margin-top: 24rpx;" />
        <ProcessProgress :value="75" label="扪衬工序 75%" />
        <view class="glass-card" style="margin-top: 20rpx; overflow: hidden;">
          <image class="full-image" :src="assets.process.coverPreviewStep1" mode="widthFix" />
        </view>
        <view class="glass-card" style="margin-top: 20rpx; padding: 26rpx;">
          <text style="display: block; color: #402616; font-size: 28rpx; line-height: 1.8;">
            这里优先保留原有两阶段逻辑：涂浆糊、贴灯纸。因为你当前项目已依赖 canvas 与进度统计，所以这一页建议 H5 端先继续沿用画布实现，再逐步抽成 uni-app 兼容层。
          </text>
          <text style="display: block; margin-top: 14rpx; color: rgba(64,38,22,0.72); font-size: 24rpx;">
            扪衬画布尺寸 {{ diyCanvasConfig.cover.width }} x {{ diyCanvasConfig.cover.height }}，完成阈值 {{ diyCanvasConfig.cover.completeThreshold }}。
          </text>
        </view>
        <button class="glass-card" style="display: flex; align-items: center; justify-content: center; width: 100%; margin-top: 20rpx; padding: 24rpx;" @click="pushPage(routes.diyPattern)">
          <text style="color: #8f1f14; font-size: 30rpx; font-weight: 700;">进入图案粘贴</text>
        </button>
      </view>
    </scroll-view>
  </view>
</template>
