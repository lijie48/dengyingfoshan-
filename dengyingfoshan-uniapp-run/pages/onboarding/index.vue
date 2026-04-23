<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { routes } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth'
import { switchPage } from '@/utils/router'
import { readStorage, storageKeys, writeStorage } from '@/utils/storage'

const slides = [
  {
    background: '/static/legacy/app-ui/引导页/引导页3UI界面图/引导页3背景图.png',
    lantern: '/static/legacy/app-ui/引导页/引导页1UI界面图/彩灯1.png',
    slogan: '/static/legacy/app-ui/引导页/引导页1UI界面图/标语1.png',
  },
  {
    background: '/static/legacy/app-ui/引导页/引导页3UI界面图/引导页3背景图.png',
    lantern: '/static/legacy/app-ui/引导页/引导页2UI界面图/彩灯2.png',
    slogan: '/static/legacy/app-ui/引导页/引导页2UI界面图/标语2.png',
  },
  {
    background: '/static/legacy/app-ui/引导页/引导页3UI界面图/引导页3背景图.png',
    lantern: '/static/legacy/app-ui/引导页/引导页3UI界面图/彩灯3.png',
    slogan: '/static/legacy/app-ui/引导页/引导页3UI界面图/标语3.png',
  },
] as const

const authStore = useAuthStore()
const current = ref(0)

function resolveNextRoute() {
  authStore.hydrate()
  return authStore.authenticated ? routes.home : routes.loginWelcome
}

function finishOnboarding() {
  writeStorage(storageKeys.onboardingSeen, true)
  switchPage(resolveNextRoute())
}

function nextStep() {
  if (current.value >= slides.length - 1) {
    finishOnboarding()
    return
  }

  current.value += 1
}

function handleChange(event: { detail: { current: number } }) {
  current.value = event.detail.current
}

onMounted(() => {
  if (readStorage(storageKeys.onboardingSeen, false)) {
    switchPage(resolveNextRoute())
  }
})
</script>

<template>
  <view class="mobile-page onboarding-page">
    <swiper class="onboarding-page__swiper" :current="current" @change="handleChange">
      <swiper-item v-for="(slide, index) in slides" :key="index">
        <view class="onboarding-page__slide" :style="{ backgroundImage: `url(${slide.background})` }">
          <view class="onboarding-page__artwork">
            <image class="onboarding-page__lantern" :src="slide.lantern" mode="widthFix" />
            <image class="onboarding-page__slogan" :src="slide.slogan" mode="widthFix" />
          </view>
        </view>
      </swiper-item>
    </swiper>

    <view class="onboarding-page__footer">
      <view class="onboarding-page__dots">
        <image
          v-for="(_, index) in slides"
          :key="index"
          class="onboarding-page__dot"
          :src="index === current ? '/static/legacy/app-ui/引导页/引导页3UI界面图/轮播图组件2.png' : '/static/legacy/app-ui/引导页/引导页3UI界面图/轮播图组件2.png'"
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
  overflow: hidden;
}

.onboarding-page__swiper,
.onboarding-page__slide {
  height: 100vh;
}

.onboarding-page__slide {
  background-size: 100% 100%;
  background-position: center top;
  background-repeat: no-repeat;
}

.onboarding-page__artwork {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 92rpx;
}

.onboarding-page__lantern {
  width: 606rpx;
  max-width: 80vw;
}

.onboarding-page__slogan {
  width: 422rpx;
  max-width: 58vw;
  margin-top: 36rpx;
}

.onboarding-page__footer {
  position: absolute;
  left: 36rpx;
  right: 36rpx;
  bottom: calc(56rpx + env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.onboarding-page__dots {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.onboarding-page__dot {
  width: 68rpx;
  height: 62rpx;
}

.onboarding-page__next {
  display: flex;
  align-items: center;
  justify-content: center;
}

.onboarding-page__next-image {
  width: 116rpx;
  height: 116rpx;
}

@media screen and (max-height: 760px) {
  .onboarding-page__artwork {
    padding-top: 72rpx;
  }

  .onboarding-page__lantern {
    width: 540rpx;
  }
}
</style>
