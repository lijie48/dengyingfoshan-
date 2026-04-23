<script setup lang="ts">
import { computed } from 'vue'
import BackButton from '@/components/back-button.vue'
import FavoriteButton from '@/components/favorite-button.vue'
import { assets } from '@/constants/assets'
import { communityWorks, kindCards } from '@/constants/data'
import { useFavoriteStore } from '@/stores/favorites'

const favoriteStore = useFavoriteStore()
favoriteStore.hydrate()

const favorites = computed(() => {
  const kindItems = kindCards
    .filter((item) => favoriteStore.has(item.key))
    .map((item) => ({ key: item.key, title: item.name, image: item.image }))

  const workItems = communityWorks
    .filter((item) => favoriteStore.has(`work-${item.id}`))
    .map((item) => ({ key: `work-${item.id}`, title: item.title, image: item.image }))

  return [...kindItems, ...workItems]
})
</script>

<template>
  <view class="mobile-page">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <BackButton />
        <view class="section-title" style="margin-top: 20rpx;">我的收藏</view>
        <view class="glass-card" style="margin-bottom: 18rpx; overflow: hidden;">
          <image class="full-image" :src="assets.mine.favoritesScreen" mode="widthFix" />
        </view>
        <view v-if="favorites.length" style="display: flex; flex-direction: column; gap: 18rpx;">
          <view v-for="item in favorites" :key="item.key" class="glass-card" style="display: flex; align-items: center; gap: 20rpx; padding: 22rpx;">
            <image style="width: 120rpx; height: 120rpx;" :src="item.image" mode="aspectFit" />
            <text style="flex: 1; color: #402616; font-size: 30rpx; font-weight: 700;">{{ item.title }}</text>
            <FavoriteButton
              :active="true"
              :active-icon="assets.kinds.favoriteOn"
              :inactive-icon="assets.kinds.favoriteOff"
              @toggle="favoriteStore.toggle(item.key)"
            />
          </view>
        </view>
        <view v-else class="glass-card" style="padding: 28rpx;">
          <text style="color: rgba(64,38,22,0.72); font-size: 28rpx;">当前没有收藏内容，保留独立页面结构，继续使用本地收藏状态。</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>
