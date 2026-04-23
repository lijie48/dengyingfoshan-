<script setup lang="ts">
const props = defineProps<{
  playing: boolean
  playIcon: string
  pauseIcon: string
}>()

defineEmits<{
  toggle: []
}>()
</script>

<template>
  <button class="audio-toggle" @click="$emit('toggle')">
    <image class="audio-toggle__icon" :src="props.playing ? props.pauseIcon : props.playIcon" mode="aspectFit" />
  </button>
</template>

<style scoped lang="scss">
.audio-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 88rpx;
  height: 88rpx;
}

.audio-toggle__icon {
  width: 72rpx;
  height: 72rpx;
}
</style>
