<script setup lang="ts">
const props = defineProps<{
  active: boolean
  activeIcon: string
  inactiveIcon: string
}>()

defineEmits<{
  toggle: []
}>()
</script>

<template>
  <button class="favorite-button" @click="$emit('toggle')">
    <image class="favorite-button__icon" :src="props.active ? props.activeIcon : props.inactiveIcon" mode="aspectFit" />
  </button>
</template>

<style scoped>
.favorite-button,
.favorite-button__icon {
  width: 64rpx;
  height: 64rpx;
}
</style>
