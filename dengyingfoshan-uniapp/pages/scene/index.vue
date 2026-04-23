<script setup lang="ts">
import CustomTabbar from '@/components/custom-tabbar.vue'
import { assets } from '@/constants/assets'
import { sceneCards } from '@/constants/data'
import { pushPage } from '@/utils/router'
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.scene.background})` }">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <image class="full-image" :src="assets.scene.title" mode="widthFix" />
        <view v-for="item in sceneCards" :key="item.key" class="glass-card" style="margin-top: 24rpx; padding: 22rpx;" @click="pushPage(item.route)">
          <image class="full-image" :src="item.image" mode="widthFix" />
          <text style="display: block; margin-top: 16rpx; color: #402616; font-size: 30rpx; font-weight: 700;">{{ item.title }}</text>
          <text style="display: block; margin-top: 8rpx; color: rgba(64, 38, 22, 0.72); font-size: 26rpx; line-height: 1.6;">{{ item.description }}</text>
        </view>
      </view>
    </scroll-view>

    <CustomTabbar active="scene" />
  </view>
</template>
