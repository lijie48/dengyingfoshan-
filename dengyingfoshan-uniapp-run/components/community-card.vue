<script setup lang="ts">
import FavoriteButton from './favorite-button.vue'

const props = defineProps<{
  title: string
  subtitle?: string
  caption: string
  image: string
  favorite: boolean
  favoriteOn: string
  favoriteOff: string
}>()

defineEmits<{
  click: []
  toggle: []
}>()
</script>

<template>
  <view class="community-card glass-card" @click="$emit('click')">
    <image class="community-card__image" :src="props.image" mode="widthFix" />
    <view class="community-card__body">
      <view class="community-card__header">
        <view>
          <text class="community-card__title">{{ props.title }}</text>
          <text v-if="props.subtitle" class="community-card__subtitle">{{ props.subtitle }}</text>
        </view>
        <FavoriteButton
          :active="props.favorite"
          :active-icon="props.favoriteOn"
          :inactive-icon="props.favoriteOff"
          @toggle.stop="$emit('toggle')"
        />
      </view>
      <text class="community-card__caption">{{ props.caption }}</text>
    </view>
  </view>
</template>

<style scoped lang="scss">
.community-card {
  overflow: hidden;
}

.community-card__image {
  width: 100%;
  display: block;
}

.community-card__body {
  padding: 20rpx;
}

.community-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16rpx;
}

.community-card__title {
  display: block;
  color: #402616;
  font-size: 30rpx;
  font-weight: 700;
}

.community-card__subtitle,
.community-card__caption {
  display: block;
  margin-top: 8rpx;
  color: rgba(64, 38, 22, 0.72);
  font-size: 24rpx;
  line-height: 1.6;
}
</style>
