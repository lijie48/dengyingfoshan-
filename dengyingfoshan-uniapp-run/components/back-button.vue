<script setup lang="ts">
import { backPage } from '@/utils/router'

const props = withDefaults(defineProps<{
  image?: string
}>(), {
  image: '/static/legacy/ui/calendar/返回按键.png',
})
</script>

<template>
  <button class="back-button" @click="backPage">
    <image class="back-button__image" :src="props.image" mode="aspectFit" />
  </button>
</template>

<style scoped>
.back-button {
  width: 72rpx;
  height: 72rpx;
}

.back-button__image {
  width: 72rpx;
  height: 72rpx;
}
</style>
