<script setup lang="ts">
import { assets } from '@/constants/assets'
import { routes } from '@/constants/routes'
import { pushPage } from '@/utils/router'
</script>

<template>
  <view class="mobile-page login-page" :style="{ backgroundImage: `url(${assets.auth.welcomeBackground})` }">
    <view class="login-page__inner">
      <image class="login-page__logo" :src="assets.auth.logo" mode="widthFix" />

      <view class="login-page__actions">
        <button class="login-page__action" @click="pushPage(routes.loginPhone)">
          <image class="full-image" :src="assets.auth.phoneLogin" mode="widthFix" />
        </button>
        <button class="login-page__action">
          <image class="full-image" :src="assets.auth.wechatLogin" mode="widthFix" />
        </button>
        <button class="login-page__action">
          <image class="full-image" :src="assets.auth.qqLogin" mode="widthFix" />
        </button>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.login-page {
  min-height: 100vh;
  background-size: cover;
  background-position: center;
}

.login-page__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  min-height: 100vh;
  padding: 140rpx 54rpx calc(70rpx + env(safe-area-inset-bottom));
}

.login-page__logo {
  width: 228rpx;
}

.login-page__actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.login-page__action {
  width: 100%;
}
</style>
