<script setup lang="ts">
import { computed, ref } from 'vue'
import BackButton from '@/components/back-button.vue'
import { scienceStages } from '@/constants/data'

const current = ref(0)
const activeStage = computed(() => scienceStages[current.value])
</script>

<template>
  <view class="mobile-page" :style="{ backgroundImage: `url(${activeStage.background})` }">
    <scroll-view class="page-shell" scroll-y>
      <view class="page-scroll">
        <BackButton />
        <view class="glass-card" style="margin-top: 24rpx; padding: 24rpx;">
          <image class="full-image" :src="activeStage.illustration" mode="widthFix" />
          <image class="full-image" :src="activeStage.titleArt" mode="widthFix" style="margin-top: 20rpx;" />
          <image class="full-image" :src="activeStage.copy" mode="widthFix" style="margin-top: 18rpx;" />
        </view>

        <view style="display: flex; gap: 14rpx; margin-top: 20rpx;">
          <button
            v-for="(stage, index) in scienceStages"
            :key="stage.key"
            class="glass-card"
            :style="{
              flex: 1,
              padding: '18rpx 10rpx',
              background: index === current ? '#8f1f14' : 'rgba(255,247,228,0.92)',
            }"
            @click="current = index"
          >
            <image
              :src="index === current ? stage.tabImages[stage.key] : activeStage.tabImages[stage.key]"
              mode="widthFix"
              style="width: 100%;"
            />
          </button>
        </view>
      </view>
    </scroll-view>
  </view>
</template>
