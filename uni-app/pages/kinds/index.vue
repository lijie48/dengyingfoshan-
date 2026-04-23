<script setup lang="ts">
import BackButton from '@/components/back-button.vue'
import FavoriteButton from '@/components/favorite-button.vue'
import { assets } from '@/constants/assets'
import { kindCards } from '@/constants/data'
import { useFavoriteStore } from '@/stores/favorites'

const favoriteStore = useFavoriteStore()
favoriteStore.hydrate()
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.kinds.background})` }">
    <view class="page-scroll">
      <BackButton />
      <view class="section-title" style="margin-top: 18rpx;">彩扎灯种类</view>
      <view v-for="item in kindCards" :key="item.key" class="glass-card" style="display: flex; align-items: center; gap: 20rpx; margin-top: 18rpx; padding: 22rpx;">
        <image style="width: 180rpx; height: 180rpx;" :src="item.image" mode="aspectFit" />
        <view style="flex: 1;">
          <text style="display: block; color: #402616; font-size: 30rpx; font-weight: 700;">{{ item.name }}</text>
        </view>
        <FavoriteButton
          :active="favoriteStore.has(item.key)"
          :active-icon="assets.kinds.favoriteOn"
          :inactive-icon="assets.kinds.favoriteOff"
          @toggle="favoriteStore.toggle(item.key)"
        />
      </view>
    </view>
  </view>
</template>
