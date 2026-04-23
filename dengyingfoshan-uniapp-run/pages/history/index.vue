<template>
  <view class="mobile-page">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <BackButton />
        <view class="glass-card" style="margin-top: 24rpx; overflow: hidden;">
          <image class="full-image" src="/static/legacy/deploy-images/历史UI界面图.png" mode="widthFix" />
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import BackButton from '@/components/back-button.vue'
</script>
