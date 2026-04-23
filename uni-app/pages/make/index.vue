<script setup lang="ts">
import { computed, ref } from 'vue'
import CustomTabbar from '@/components/custom-tabbar.vue'
import LanternCarousel from '@/components/lantern-carousel.vue'
import { assets } from '@/constants/assets'
import { lanternOptions } from '@/constants/data'
import { routes } from '@/constants/routes'
import { pushPage } from '@/utils/router'

const current = ref(1)

const currentLantern = computed(() => lanternOptions[current.value] ?? lanternOptions[0])
</script>

<template>
  <view class="mobile-page make-page" :style="{ backgroundImage: `url(${assets.make.background})` }">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll make-scroll">
        <image class="make-title" :src="assets.make.title" mode="widthFix" />

        <view class="make-stage">
          <LanternCarousel :items="lanternOptions" :current="current" @change="current = $event" />
        </view>

        <image class="make-label" :src="currentLantern.labelImage" mode="widthFix" />

        <view class="make-actions">
          <button class="make-action" @click="pushPage(routes.diyDesign)">
            <image class="make-action__image" :src="assets.make.start" mode="widthFix" />
          </button>

          <button class="make-action make-action--secondary" @click="pushPage(routes.science)">
            <image class="make-action__image" :src="assets.make.science" mode="widthFix" />
          </button>
        </view>
      </view>
    </scroll-view>

    <CustomTabbar active="make" />
  </view>
</template>

<style scoped lang="scss">
.make-page {
  background-position: center top;
}

.make-scroll {
  padding-top: 28rpx;
  padding-bottom: 220rpx;
}

.make-title {
  width: 100%;
  display: block;
}

.make-stage {
  margin-top: 24rpx;
  padding: 12rpx 0 0;
}

.make-label {
  width: 100%;
  display: block;
  margin-top: 8rpx;
}

.make-actions {
  margin-top: 28rpx;
}

.make-action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.make-action--secondary {
  margin-top: 18rpx;
}

.make-action__image {
  width: 100%;
  display: block;
}
</style>
