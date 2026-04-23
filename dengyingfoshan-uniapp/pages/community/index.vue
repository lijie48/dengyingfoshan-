<script setup lang="ts">
import { computed } from 'vue'
import CommunityCard from '@/components/community-card.vue'
import CustomTabbar from '@/components/custom-tabbar.vue'
import { assets } from '@/constants/assets'
import { communityActivities, communityWorks } from '@/constants/data'
import { routes } from '@/constants/routes'
import { useFavoriteStore } from '@/stores/favorites'
import { pushPage } from '@/utils/router'

const favoriteStore = useFavoriteStore()
favoriteStore.hydrate()

const workColumns = computed(() => [
  communityWorks.filter((_, index) => index % 2 === 0),
  communityWorks.filter((_, index) => index % 2 === 1),
])
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.community.mainBackground})` }">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <view class="section-title">
          <text>社区首页</text>
          <button style="color: #8f1f14; font-size: 26rpx;" @click="pushPage(routes.communityPlaza)">活动广场</button>
        </view>

        <swiper class="glass-card" style="height: 360rpx;" circular autoplay interval="3200">
          <swiper-item v-for="activity in communityActivities" :key="activity.id">
            <image class="full-image" :src="activity.image" mode="aspectFill" style="height: 360rpx;" @click="pushPage(routes.communityDetail, { id: activity.id })" />
          </swiper-item>
        </swiper>

        <view style="display: flex; gap: 18rpx; margin-top: 18rpx;">
          <button class="glass-card" style="flex: 1; overflow: hidden;" @click="pushPage(routes.communityPlaza)">
            <image class="full-image" :src="assets.community.entryPlaza" mode="widthFix" />
          </button>
          <button class="glass-card" style="flex: 1; overflow: hidden;">
            <image class="full-image" :src="assets.community.entryNews" mode="widthFix" />
          </button>
        </view>

        <view class="section-title" style="margin-top: 28rpx;">
          <image :src="assets.community.recommendTitle" mode="widthFix" style="width: 180rpx;" />
          <image :src="assets.community.rankTitle" mode="widthFix" style="width: 128rpx;" />
        </view>

        <view style="display: flex; gap: 18rpx;">
          <view v-for="(column, columnIndex) in workColumns" :key="columnIndex" style="flex: 1; display: flex; flex-direction: column; gap: 18rpx;">
            <CommunityCard
              v-for="work in column"
              :key="work.id"
              :title="work.title"
              :caption="work.caption"
              :image="work.image"
              :favorite="favoriteStore.has(`work-${work.id}`)"
              :favorite-on="assets.community.favoriteOn"
              :favorite-off="assets.community.favoriteOff"
              @click="pushPage(routes.communityDetail, { id: 1 })"
              @toggle="favoriteStore.toggle(`work-${work.id}`)"
            />
          </view>
        </view>
      </view>
    </scroll-view>

    <CustomTabbar active="community" />
  </view>
</template>
