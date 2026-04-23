<script setup lang="ts">
import { onLaunch, onShow } from '@dcloudio/uni-app'
import { useAuthStore } from '@/stores/auth'
import { usePreferenceStore } from '@/stores/preferences'

const authStore = useAuthStore()
const preferenceStore = usePreferenceStore()

onLaunch(() => {
  authStore.hydrate()
  preferenceStore.hydrate()
})

onShow(() => {
  authStore.hydrate()
})
</script>

<style lang="scss">
@import './uni.scss';

page {
  background: #f7ecd2;
  color: #402616;
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

view,
text,
button,
image,
scroll-view,
swiper,
swiper-item {
  box-sizing: border-box;
}

button {
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  line-height: 1;
}

button::after {
  border: 0;
}
</style>
