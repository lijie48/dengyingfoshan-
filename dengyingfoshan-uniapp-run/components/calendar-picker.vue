<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  visible: boolean
  year: number
  month: number
  day: number
}>()

const emit = defineEmits<{
  close: []
  confirm: [{ year: number; month: number; day: number }]
}>()

const years = Array.from({ length: 6 }, (_, index) => 2023 + index)
const months = Array.from({ length: 12 }, (_, index) => index + 1)
const selectedYear = ref(props.year)
const selectedMonth = ref(props.month)
const selectedDay = ref(props.day)

const days = computed(() => {
  const count = new Date(selectedYear.value, selectedMonth.value, 0).getDate()
  return Array.from({ length: count }, (_, index) => index + 1)
})

const pickerValue = computed(() => [
  years.findIndex((item) => item === selectedYear.value),
  months.findIndex((item) => item === selectedMonth.value),
  Math.max(days.value.findIndex((item) => item === selectedDay.value), 0),
])

watch(
  () => [props.year, props.month, props.day],
  ([year, month, day]) => {
    selectedYear.value = year
    selectedMonth.value = month
    selectedDay.value = day
  },
)

function handleChange(event: { detail: { value: number[] } }) {
  const [yearIndex, monthIndex, dayIndex] = event.detail.value
  selectedYear.value = years[yearIndex] ?? selectedYear.value
  selectedMonth.value = months[monthIndex] ?? selectedMonth.value
  selectedDay.value = days.value[dayIndex] ?? 1
}

function confirm() {
  emit('confirm', {
    year: selectedYear.value,
    month: selectedMonth.value,
    day: selectedDay.value,
  })
}
</script>

<template>
  <view v-if="props.visible" class="calendar-picker">
    <view class="calendar-picker__mask" @click="$emit('close')" />
    <view class="calendar-picker__panel glass-card">
      <picker-view class="calendar-picker__wheel" :value="pickerValue" indicator-style="height: 46px;" @change="handleChange">
        <picker-view-column>
          <view v-for="yearItem in years" :key="yearItem" class="calendar-picker__item">{{ yearItem }}年</view>
        </picker-view-column>
        <picker-view-column>
          <view v-for="monthItem in months" :key="monthItem" class="calendar-picker__item">{{ monthItem }}月</view>
        </picker-view-column>
        <picker-view-column>
          <view v-for="dayItem in days" :key="dayItem" class="calendar-picker__item">{{ dayItem }}日</view>
        </picker-view-column>
      </picker-view>

      <view class="calendar-picker__actions">
        <button class="calendar-picker__btn" @click="$emit('close')">取消</button>
        <button class="calendar-picker__btn calendar-picker__btn--primary" @click="confirm">确定</button>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.calendar-picker {
  position: fixed;
  inset: 0;
  z-index: 50;
}

.calendar-picker__mask {
  position: absolute;
  inset: 0;
  background: rgba(37, 21, 13, 0.48);
}

.calendar-picker__panel {
  position: absolute;
  left: 24rpx;
  right: 24rpx;
  bottom: calc(24rpx + env(safe-area-inset-bottom));
  padding: 24rpx;
}

.calendar-picker__wheel {
  width: 100%;
  height: 360rpx;
}

.calendar-picker__item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 92rpx;
  color: #402616;
  font-size: 30rpx;
}

.calendar-picker__actions {
  display: flex;
  gap: 20rpx;
  margin-top: 20rpx;
}

.calendar-picker__btn {
  flex: 1;
  height: 84rpx;
  border-radius: 999rpx;
  background: rgba(143, 31, 20, 0.08);
  color: #8f1f14;
  font-size: 28rpx;
  font-weight: 600;
}

.calendar-picker__btn--primary {
  background: #8f1f14;
  color: #fff7ea;
}

@media screen and (min-width: 768px) {
  .calendar-picker {
    left: 50%;
    right: auto;
    width: var(--app-frame-width);
    transform: translateX(-50%);
  }
}
</style>
