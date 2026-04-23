<script setup lang="ts">
const props = defineProps<{
  value: number
  label?: string
}>()
</script>

<template>
  <view class="process-progress glass-card">
    <view class="process-progress__track">
      <view class="process-progress__fill" :style="{ width: `${props.value}%` }" />
    </view>
    <text class="process-progress__label">{{ props.label ?? `${props.value}%` }}</text>
  </view>
</template>

<style scoped lang="scss">
.process-progress {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 18rpx 22rpx;
}

.process-progress__track {
  flex: 1;
  height: 18rpx;
  border-radius: 999rpx;
  background: rgba(143, 31, 20, 0.12);
  overflow: hidden;
}

.process-progress__fill {
  height: 100%;
  border-radius: 999rpx;
  background: linear-gradient(90deg, #d59a39, #8f1f14);
}

.process-progress__label {
  color: #8f1f14;
  font-size: 26rpx;
  font-weight: 700;
}
</style>
