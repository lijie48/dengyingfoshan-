<script setup lang="ts">
import { computed, ref } from 'vue'
import BackButton from '@/components/back-button.vue'
import CalendarPicker from '@/components/calendar-picker.vue'
import { assets } from '@/constants/assets'
import { usePreferenceStore } from '@/stores/preferences'

const preferenceStore = usePreferenceStore()
preferenceStore.hydrate()

const pickerVisible = ref(false)
const selected = ref({
  year: 2026,
  month: 2,
  day: 18,
})

const dateKey = computed(() => `${selected.value.year}-${selected.value.month}-${selected.value.day}`)
const signed = computed(() => preferenceStore.signedDates.includes(dateKey.value))

function sign() {
  preferenceStore.toggleSignedDate(dateKey.value)
}

function handleConfirm(value: { year: number; month: number; day: number }) {
  selected.value = value
  pickerVisible.value = false
}
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${assets.calendar.background})` }">
    <view class="page-scroll calendar-page">
      <view class="calendar-page__header">
        <BackButton :image="assets.calendar.back" />
        <image class="calendar-page__title" :src="assets.calendar.title" mode="widthFix" />
        <view class="calendar-page__space" />
      </view>

      <view class="calendar-page__card glass-card">
        <text class="calendar-page__date">{{ selected.year }}年{{ selected.month }}月{{ selected.day }}日</text>
        <button class="calendar-page__picker-btn" @click="pickerVisible = true">选择日期</button>
        <button class="calendar-page__sign-btn" @click="sign">
          <image class="calendar-page__sign-image" :src="signed ? assets.calendar.daySigned : assets.calendar.dayPending" mode="aspectFit" />
        </button>
      </view>

      <view class="calendar-page__detail glass-card">
        <image class="full-image" :src="selected.day === 18 ? assets.calendar.detail18 : assets.calendar.detail17" mode="widthFix" />
      </view>
    </view>

    <CalendarPicker
      :visible="pickerVisible"
      :year="selected.year"
      :month="selected.month"
      :day="selected.day"
      @close="pickerVisible = false"
      @confirm="handleConfirm"
    />
  </view>
</template>

<style scoped lang="scss">
.calendar-page__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.calendar-page__title {
  width: 240rpx;
}

.calendar-page__space {
  width: 72rpx;
}

.calendar-page__card,
.calendar-page__detail {
  margin-top: 24rpx;
  padding: 28rpx;
}

.calendar-page__date {
  display: block;
  color: #8f1f14;
  font-size: 36rpx;
  font-weight: 700;
  text-align: center;
}

.calendar-page__picker-btn,
.calendar-page__sign-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-top: 20rpx;
}

.calendar-page__picker-btn {
  height: 84rpx;
  border-radius: 999rpx;
  background: rgba(143, 31, 20, 0.08);
  color: #8f1f14;
  font-size: 28rpx;
}

.calendar-page__sign-image {
  width: 170rpx;
  height: 170rpx;
}
</style>
