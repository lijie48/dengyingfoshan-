<script setup lang="ts">
import BackButton from '@/components/back-button.vue'
import { assets } from '@/constants/assets'
</script>

<template>
  <view class="mobile-page">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <BackButton />
        <view class="glass-card" style="margin-top: 24rpx; overflow: hidden;">
          <image class="full-image" :src="assets.mine.honorWallScreen" mode="widthFix" />
        </view>
      </view>
    </scroll-view>
  </view>
</template>
