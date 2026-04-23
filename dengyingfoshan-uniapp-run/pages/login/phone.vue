<script setup lang="ts">
import { reactive } from 'vue'
import BackButton from '@/components/back-button.vue'
import { assets } from '@/constants/assets'
import { routes } from '@/constants/routes'
import { useAuthStore } from '@/stores/auth'
import { switchPage } from '@/utils/router'

const authStore = useAuthStore()

const form = reactive({
  phone: '',
  password: '',
})

function submit() {
  if (!form.phone) {
    uni.showToast({ title: '璇疯緭鍏ユ墜鏈哄彿', icon: 'none' })
    return
  }

  authStore.login(form.phone)
  switchPage(routes.home)
}
</script>

<template>
  <view class="mobile-page login-phone" :style="{ backgroundImage: `url(${assets.auth.phoneBackground})` }">
    <view class="login-phone__header">
      <BackButton image="/static/legacy/ui/calendar/返回按键.png" />
    </view>

    <view class="login-phone__panel glass-card">
      <image class="login-phone__logo" :src="assets.auth.logo" mode="widthFix" />

      <view class="login-phone__field">
        <image class="login-phone__field-icon" :src="assets.auth.phoneIcon" mode="aspectFit" />
        <input v-model="form.phone" class="login-phone__input" type="number" maxlength="11" placeholder="璇疯緭鍏ユ墜鏈哄彿" />
      </view>

      <view class="login-phone__field">
        <image class="login-phone__field-icon" :src="assets.auth.lockIcon" mode="aspectFit" />
        <input v-model="form.password" class="login-phone__input" password placeholder="璇疯緭鍏ュ瘑鐮? />
      </view>

      <button class="login-phone__submit" @click="submit">
        <image class="full-image" :src="assets.auth.submit" mode="widthFix" />
      </button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.login-phone {
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  padding: 40rpx 28rpx calc(60rpx + env(safe-area-inset-bottom));
}

.login-phone__panel {
  margin-top: 160rpx;
  padding: 40rpx 30rpx;
}

.login-phone__logo {
  width: 188rpx;
  margin: 0 auto 32rpx;
}

.login-phone__field {
  display: flex;
  align-items: center;
  gap: 20rpx;
  height: 96rpx;
  margin-bottom: 24rpx;
  padding: 0 24rpx;
  border-radius: 999rpx;
  background: rgba(255, 248, 235, 0.94);
}

.login-phone__field-icon {
  width: 36rpx;
  height: 36rpx;
}

.login-phone__input {
  flex: 1;
  color: #402616;
  font-size: 28rpx;
}

.login-phone__submit {
  margin-top: 18rpx;
}
</style>
