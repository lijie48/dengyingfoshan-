<script setup lang="ts">
import { ref } from 'vue'
import { onboardingSlides } from '@/constants/data'
import { routes } from '@/constants/routes'
import { switchPage } from '@/utils/router'

const current = ref(0)

function nextStep() {
  if (current.value >= onboardingSlides.length - 1) {
    switchPage(routes.loginWelcome)
    return
  }

  current.value += 1
}
</script>

<template>
  <view class="mobile-page onboarding-page">
    <swiper class="onboarding-page__swiper" :current="current" @change="current = $event.detail.current">
      <swiper-item v-for="(slide, index) in onboardingSlides" :key="index">
        <view class="onboarding-page__slide" :style="{ backgroundImage: `url(${slide.background})` }">
          <image class="onboarding-page__lantern" :src="slide.lantern" mode="widthFix" />
          <image class="onboarding-page__slogan" :src="slide.slogan" mode="widthFix" />
        </view>
      </swiper-item>
    </swiper>

    <view class="onboarding-page__footer">
      <view class="onboarding-page__dots">
        <image
          v-for="(_, index) in onboardingSlides"
          :key="index"
          class="onboarding-page__dot"
          :src="index === current ? '/static/legacy/app-ui/引导页/引导页1UI界面图/轮播图组件1.png' : '/static/legacy/app-ui/引导页/引导页1UI界面图/轮播图组件2.png'"
          mode="aspectFit"
        />
      </view>

      <button class="onboarding-page__next" @click="nextStep">
        <image class="onboarding-page__next-image" src="/static/legacy/app-ui/补充/下一个.png" mode="aspectFit" />
      </button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.onboarding-page {
  position: relative;
  min-height: 100vh;
}

.onboarding-page__swiper,
.onboarding-page__slide {
  min-height: 100vh;
}

.onboarding-page__slide {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-size: cover;
  background-position: center;
}

.onboarding-page__lantern {
  width: 72%;
}

.onboarding-page__slogan {
  width: 62%;
  margin-top: 28rpx;
}

.onboarding-page__footer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(48rpx + env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 36rpx;
}

.onboarding-page__dots {
  display: flex;
  gap: 12rpx;
}

.onboarding-page__dot {
  width: 34rpx;
  height: 34rpx;
}

.onboarding-page__next-image {
  width: 116rpx;
  height: 116rpx;
}
</style>
