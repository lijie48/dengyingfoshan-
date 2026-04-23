<script setup lang="ts">
import { computed } from 'vue'
import { assets } from '@/constants/assets'
import { tabbarItems } from '@/constants/data'
import { switchPage } from '@/utils/router'

const props = defineProps<{
  active: string
}>()

const items = computed(() => tabbarItems)

function handleClick(route: string) {
  switchPage(route)
}
</script>

<template>
  <view class="tabbar safe-bottom">
    <image class="tabbar__bg" :src="assets.nav.background" mode="widthFix" />
    <view class="tabbar__items">
      <button
        v-for="item in items"
        :key="item.key"
        class="tabbar__item"
        @click="handleClick(item.route)"
      >
        <image
          class="tabbar__icon"
          :src="props.active === item.key ? item.activeIcon : item.icon"
          mode="aspectFit"
        />
      </button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 30;
}

.tabbar__bg {
  width: 100%;
  display: block;
}

.tabbar__items {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 18rpx 34rpx 30rpx;
}

.tabbar__item {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120rpx;
  height: 84rpx;
}

.tabbar__icon {
  width: 84rpx;
  height: 84rpx;
}

@media screen and (min-width: 768px) {
  .tabbar {
    left: 50%;
    right: auto;
    width: var(--app-frame-width);
    transform: translateX(-50%);
  }
}
</style>
