# uni-app 迁移说明

## 1. 当前已落地的迁移结构

- 新增独立迁移工程目录：`/E:/qingrong_project/uni-app`
- 保留原 H5 项目：`/E:/qingrong_project/frontend`
- 已复制现有静态资源到：`/E:/qingrong_project/uni-app/static/legacy`
- 已搭建 `App.vue / main.ts / pages.json / manifest.json / uni.scss / stores / utils / components / pages`

## 2. 完整目录结构

```text
uni-app
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ App.vue
├─ main.ts
├─ pages.json
├─ manifest.json
├─ uni.scss
├─ components
│  ├─ audio-toggle.vue
│  ├─ back-button.vue
│  ├─ calendar-picker.vue
│  ├─ community-card.vue
│  ├─ custom-tabbar.vue
│  ├─ favorite-button.vue
│  ├─ lantern-carousel.vue
│  ├─ model-viewer-h5.vue
│  ├─ process-progress.vue
│  └─ scene-popup.vue
├─ composables
│  ├─ useCanvasRevealStage.ts
│  └─ useDragPlacementStage.ts
├─ constants
│  ├─ assets.ts
│  ├─ data.ts
│  └─ routes.ts
├─ stores
│  ├─ auth.ts
│  ├─ favorites.ts
│  └─ preferences.ts
├─ utils
│  ├─ audio.ts
│  ├─ platform.ts
│  ├─ router.ts
│  └─ storage.ts
├─ pages
│  ├─ onboarding/index.vue
│  ├─ login/welcome.vue
│  ├─ login/phone.vue
│  ├─ home/index.vue
│  ├─ calendar/index.vue
│  ├─ history/index.vue
│  ├─ category/index.vue
│  ├─ kinds/index.vue
│  ├─ make/index.vue
│  ├─ diy/design.vue
│  ├─ diy/frame.vue
│  ├─ diy/cover.vue
│  ├─ diy/pattern.vue
│  ├─ diy/assemble.vue
│  ├─ diy/success.vue
│  ├─ science/index.vue
│  ├─ scene/index.vue
│  ├─ scene/festival.vue
│  ├─ community/index.vue
│  ├─ community/plaza.vue
│  ├─ community/detail.vue
│  ├─ mine/index.vue
│  ├─ mine/honor.vue
│  └─ mine/favorites.vue
└─ static/legacy
```

## 3. 页面拆分与现有功能对应

### 第一优先级：已建骨架

- `pages/onboarding/index`
- `pages/login/welcome`
- `pages/login/phone`
- `pages/home/index`
- `pages/make/index`
- `pages/scene/index`
- `pages/community/index`
- `pages/mine/index`
- `components/custom-tabbar`

### 第二优先级：已建入口骨架

- `pages/calendar/index`
- `components/calendar-picker`
- `pages/community/plaza`
- `pages/community/detail`
- `pages/mine/honor`
- `pages/mine/favorites`
- `components/scene-popup`
- `components/favorite-button`

### 第三优先级：已建迁移容器

- `pages/diy/design`
- `pages/diy/frame`
- `pages/diy/cover`
- `pages/diy/pattern`
- `pages/diy/assemble`
- `pages/diy/success`
- `pages/science/index`
- `components/process-progress`
- `composables/useCanvasRevealStage.ts`
- `composables/useDragPlacementStage.ts`

## 4. Vue 3 + Vite + TS 到 uni-app 的对应关系

| 当前写法 | uni-app 迁移写法 | 说明 |
|---|---|---|
| `createApp(App).mount('#app')` | `createSSRApp(App)` | uni-app Vue3 标准入口 |
| 单 `App.vue` 状态切页 | `pages.json + uni.navigateTo/reLaunch` | 改成页面路由体系 |
| `window.localStorage` | `uni.getStorageSync / uni.setStorageSync` | 已在 `utils/storage.ts` 抽象 |
| `new Audio()` | `uni.createInnerAudioContext()` | 已在 `utils/audio.ts` 抽象 |
| `PointerEvent` | `touchstart/touchmove/touchend` | DIY/场景为高风险重点 |
| DOM 手工轮播 | `swiper / scroll-view` | 引导页、制作页、社区已按此方向落骨架 |
| 单组件集中状态 | 页面状态 + Pinia 小型 store | 当前只抽登录/收藏/偏好 |
| `publicAsset()` | `constants/assets.ts` 英文 key 映射 | 不再依赖 H5 路径转换函数 |

## 5. Web/H5 API 替换建议

### 可在 uni-app H5 下继续兼容使用

- `setTimeout / clearTimeout`
- `scroll-view`
- `canvas`
- `@google/model-viewer`
  说明：仅建议在 `#ifdef H5` 下保留，通过 `model-viewer-h5.vue` 做隔离

### 必须替换为 uni-app 方案

- `window.localStorage`
  替换为 `uni.getStorageSync / uni.setStorageSync`
- `new Audio()`
  替换为 `uni.createInnerAudioContext()`
- `window.addEventListener(...)`
  页面级事件改为 `onShow / onHide / onUnload` 或组件事件绑定
- `new URL(track, window.location.href)`
  统一改成静态资源路径映射

### 适合做条件编译

- `@google/model-viewer`
  `#ifdef H5` 保留，`#ifndef H5` 回退海报图
- `getBoundingClientRect()`
  H5 可继续使用；多端建议逐步改 `uni.createSelectorQuery()`
- `document.createElement('canvas')`
  H5 可保守保留；多端改 `canvas` 组件与上下文 API

### 高风险点，建议保守迁移

- DIY 设计工序：`canvas` 擦除、完成度统计
- DIY 扎廊/图案/装配：拖拽、命中判断、坐标换算
- 场景横向漫游：全景拖动手感
- 首页 3D 模型：`model-viewer` 自定义元素
- 日历滚轮：当前更适合用 `picker-view` 模拟原交互

## 6. 高风险模块建议的迁移顺序

1. 先把原 `App.vue` 中 DIY 与场景相关的纯数据提取出来
2. 再把画布算法和拖拽算法迁成 composable
3. 最后替换页面事件绑定与节点查询

### 设计/扪衬工序

- H5 优先保留 `canvas` 写法
- 先迁算法，再迁节点获取方式
- 完成度逻辑不建议重写成“拍脑袋百分比”

### 扎廊/图案/装配工序

- 先保留 H5 命中区域思路
- 将目标槽位与部件定义抽成数据
- `PointerEvent` 改为 `touch` 事件时，保持现有点击与拖拽两条路径

### 场景漫游

- 先用 `scroll-view scroll-x` 还原移动端拖动体验
- 热点弹层单独组件化
- 若后续还要做更精细惯性滑动，再引入自定义 touch 处理

## 7. H5 手机端体验优化建议

- 首页、场景、DIY 页面保留 `scroll-view`/触摸优先
- 底部导航继续使用自定义组件，不直接换原生 tabBar
- 音频只在用户交互后启动，减少移动浏览器自动播放限制
- 3D 模型继续优先服务 H5，不强行追求全端一致
- 先验证 375px/390px/414px 宽度下的视觉还原度

## 8. 当前未确认存在、不能写死到主迁移方案里的能力

- 标准 `vue-router` 业务路由体系
- `URLSearchParams` 主流程
- Kivicube / AR 外链
- 摄像头权限申请
- `navigator.mediaDevices.getUserMedia()`

这些能力在当前版本未确认存在，不应作为本次迁移主前提。若其他分支或后续版本出现，再按条件编译或平台适配补入。

## 9. 下一步建议

### 直接继续改的顺序

1. 从 `frontend/src/App.vue` 抽出首页、制作、场景、社区、我的的数据常量
2. 把这些常量并入 `src/constants/data.ts`
3. 逐页复制样式块，替换为 uni-app 标签
4. 最后再迁 DIY 和 `model-viewer`

### 如果你使用 HBuilderX 新建工程再导入

请直接参考：

- `/E:/qingrong_project/uni-app/HBUILDERX_IMPORT.md`

### 你当前可以直接继续接着改的核心文件

- `/E:/qingrong_project/uni-app/pages/home/index.vue`
- `/E:/qingrong_project/uni-app/pages/make/index.vue`
- `/E:/qingrong_project/uni-app/pages/scene/festival.vue`
- `/E:/qingrong_project/uni-app/pages/community/index.vue`
- `/E:/qingrong_project/uni-app/pages/diy/design.vue`
- `/E:/qingrong_project/uni-app/composables/useCanvasRevealStage.ts`
- `/E:/qingrong_project/uni-app/composables/useDragPlacementStage.ts`
