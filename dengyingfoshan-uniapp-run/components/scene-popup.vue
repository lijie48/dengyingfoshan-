<script setup lang="ts">
defineProps<{
  visible: boolean
  title: string
  description: string
}>()

defineEmits<{
  close: []
}>()
</script>

<template>
  <view v-if="visible" class="scene-popup">
    <view class="scene-popup__mask" @click="$emit('close')" />
    <view class="scene-popup__panel glass-card">
      <text class="scene-popup__title">{{ title }}</text>
      <text class="scene-popup__description">{{ description }}</text>
      <button class="scene-popup__button" @click="$emit('close')">我知道了</button>
    </view>
  </view>
</template>

<style scoped lang="scss">
.scene-popup {
  position: fixed;
  inset: 0;
  z-index: 40;
}

.scene-popup__mask {
  position: absolute;
  inset: 0;
  background: rgba(28, 13, 8, 0.46);
}

.scene-popup__panel {
  position: absolute;
  left: 36rpx;
  right: 36rpx;
  bottom: 140rpx;
  padding: 34rpx;
}

.scene-popup__title {
  display: block;
  color: #8f1f14;
  font-size: 34rpx;
  font-weight: 700;
}

.scene-popup__description {
  display: block;
  margin-top: 18rpx;
  color: rgba(64, 38, 22, 0.86);
  font-size: 28rpx;
  line-height: 1.7;
}

.scene-popup__button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 88rpx;
  margin-top: 28rpx;
  border-radius: 999rpx;
  background: #8f1f14;
  color: #fff8ea;
  font-size: 28rpx;
  font-weight: 600;
}

@media screen and (min-width: 768px) {
  .scene-popup {
    left: 50%;
    right: auto;
    width: var(--app-frame-width);
    transform: translateX(-50%);
  }
}
</style>
