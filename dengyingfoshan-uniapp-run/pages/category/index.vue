<script setup lang="ts">
import BackButton from '@/components/back-button.vue'
import { categoryCards } from '@/constants/data'
import { routes } from '@/constants/routes'
import { pushPage } from '@/utils/router'
</script>

<template>
  <view class="mobile-page" style="background-image: url('/static/legacy/ui/category/分类背景图.png');">
    <view class="page-scroll">
      <BackButton />
      <view class="section-title" style="margin-top: 18rpx;">褰╃伅鍒嗙被</view>
      <view v-for="item in categoryCards" :key="item.key" class="glass-card" style="margin-top: 18rpx; padding: 24rpx;" @click="pushPage(routes.kinds)">
        <image class="full-image" :src="item.image" mode="widthFix" />
        <text style="display: block; margin-top: 14rpx; color: #402616; font-size: 26rpx; line-height: 1.7;">{{ item.description }}</text>
      </view>
    </view>
  </view>
</template>
