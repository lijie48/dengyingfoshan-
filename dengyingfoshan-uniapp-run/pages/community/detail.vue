<script setup lang="ts">
import { computed, ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import BackButton from '@/components/back-button.vue'
import { assets } from '@/constants/assets'
import { communityActivities } from '@/constants/data'

const activityId = ref(1)

onLoad((query: any) => {
  const rawId = Number(query?.id)
  activityId.value = Number.isFinite(rawId) && rawId > 0 ? rawId : 1
})

const activity = computed(() => communityActivities.find((item) => item.id === activityId.value) ?? communityActivities[0])
</script>

<template>
  <view class="mobile-page">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <BackButton :image="assets.community.detailBack" />
        <view class="glass-card" style="margin-top: 24rpx; overflow: hidden;">
          <view style="padding: 24rpx;">
            <image class="full-image" :src="assets.community.detailMainTitle" mode="widthFix" />
            <image class="full-image" :src="assets.community.detailMeta" mode="widthFix" style="margin-top: 16rpx;" />
            <image class="full-image" :src="assets.community.detailHero" mode="widthFix" style="margin-top: 18rpx;" />

            <image class="full-image" :src="assets.community.detailThemeTitle" mode="widthFix" style="margin-top: 22rpx;" />
            <image class="full-image" :src="assets.community.detailThemeBody" mode="widthFix" style="margin-top: 12rpx;" />

            <image class="full-image" :src="assets.community.detailTimeTitle" mode="widthFix" style="margin-top: 22rpx;" />
            <image class="full-image" :src="assets.community.detailTimeBody" mode="widthFix" style="margin-top: 12rpx;" />

            <image class="full-image" :src="assets.community.detailPrizeTitle" mode="widthFix" style="margin-top: 22rpx;" />
            <image class="full-image" :src="assets.community.detailPrizeBody" mode="widthFix" style="margin-top: 12rpx;" />
            <image class="full-image" :src="assets.community.detailPrizeImage" mode="widthFix" style="margin-top: 18rpx;" />

            <image class="full-image" :src="assets.community.detailJoinTitle" mode="widthFix" style="margin-top: 22rpx;" />
            <image class="full-image" :src="assets.community.detailJoinBody" mode="widthFix" style="margin-top: 12rpx;" />
          </view>
        </view>
      </view>
    </scroll-view>
  </view>
</template>
