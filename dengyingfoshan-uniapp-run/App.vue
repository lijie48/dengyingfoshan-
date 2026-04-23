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

html,
body,
#app {
  width: 100%;
  min-height: 100%;
  margin: 0;
}

page {
  background: #f7ecd2;
  color: #402616;
  font-family: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

body {
  overflow-x: hidden;
  background: #ead9ba;
}

uni-app,
uni-page,
uni-page-wrapper,
uni-page-body {
  display: block;
  min-height: 100vh;
}

@media screen and (min-width: 768px) {
  uni-page {
    width: var(--app-frame-width);
    margin: 0 auto;
    background: #f7ecd2;
    box-shadow: 0 20px 64px rgba(84, 36, 15, 0.16);
  }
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
