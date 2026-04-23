<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { isH5 } from '@/utils/platform'

const props = defineProps<{
  src: string
  poster: string
}>()

const viewerReady = ref(false)

onMounted(async () => {
  if (!isH5) {
    return
  }

  try {
    await import('@google/model-viewer')
    viewerReady.value = true
  } catch (error) {
    console.warn('Failed to load @google/model-viewer, fallback poster will be used.', error)
  }
})
</script>

<template>
  <view class="model-viewer-wrap">
    <!-- #ifdef H5 -->
    <model-viewer
      v-if="viewerReady"
      class="model-viewer-wrap__viewer"
      :src="props.src"
      auto-rotate
      camera-controls
      shadow-intensity="1"
      exposure="0.9"
    />
    <image v-else class="model-viewer-wrap__fallback" :src="props.poster" mode="widthFix" />
    <!-- #endif -->

    <!-- #ifndef H5 -->
    <image class="model-viewer-wrap__fallback" :src="props.poster" mode="widthFix" />
    <!-- #endif -->
  </view>
</template>

<style scoped>
.model-viewer-wrap {
  width: 100%;
  min-height: 620rpx;
}

.model-viewer-wrap__viewer,
.model-viewer-wrap__fallback {
  width: 100%;
  height: 620rpx;
  display: block;
}
</style>
