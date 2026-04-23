<script setup lang="ts">
import { computed, ref } from 'vue'
import BackButton from '@/components/back-button.vue'
import CommunityCard from '@/components/community-card.vue'
import { assets } from '@/constants/assets'
import { communityActivities, communityTopics } from '@/constants/data'
import { routes } from '@/constants/routes'
import { useFavoriteStore } from '@/stores/favorites'
import { pushPage } from '@/utils/router'

const keyword = ref('')
const favoriteStore = useFavoriteStore()
favoriteStore.hydrate()

const list = computed(() => {
  const normalized = keyword.value.trim().toLowerCase()
  if (!normalized) {
    return communityActivities
  }

  return communityActivities.filter((item) => `${item.title}${item.subtitle}${item.caption}`.toLowerCase().includes(normalized))
})
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.community.plazaBackground})` }">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <view style="display: flex; align-items: center; gap: 18rpx;">
          <BackButton />
          <input v-model="keyword" style="flex: 1; height: 76rpx; padding: 0 24rpx; border-radius: 999rpx; background: rgba(255,248,235,0.95); color: #402616; font-size: 28rpx;" placeholder="搜索活动或话题" />
        </view>

        <view class="section-title" style="margin-top: 24rpx;">
          <text>本地关键词推荐</text>
        </view>

        <view style="display: flex; flex-wrap: wrap; gap: 14rpx;">
          <view v-for="tag in communityTopics" :key="tag" class="glass-card" style="padding: 14rpx 20rpx; border-radius: 999rpx;">
            <text style="color: #8f1f14; font-size: 24rpx;">{{ tag }}</text>
          </view>
        </view>

        <view style="display: flex; flex-direction: column; gap: 18rpx; margin-top: 20rpx;">
          <CommunityCard
            v-for="item in list"
            :key="item.id"
            :title="item.title"
            :subtitle="item.subtitle"
            :caption="item.caption"
            :image="item.image"
            :favorite="favoriteStore.has(`activity-${item.id}`)"
            :favorite-on="assets.community.favoriteOn"
            :favorite-off="assets.community.favoriteOff"
            @click="pushPage(routes.communityDetail, { id: item.id })"
            @toggle="favoriteStore.toggle(`activity-${item.id}`)"
          />
        </view>
      </view>
    </scroll-view>
  </view>
</template>
