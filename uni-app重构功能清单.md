# uni-app 重构功能清单

## 1. 当前项目技术现状

当前仓库实际是一个基于以下技术栈的移动端 H5 项目：

- `Vue 3`
- `Vite`
- `TypeScript`
- `@google/model-viewer`

当前实现方式不是传统静态 HTML/CSS/JS，也不是标准 uni-app 工程，而是：

- 以 `frontend/src/App.vue` 作为主要页面承载文件
- 通过响应式状态控制页面切换
- 已完成移动端页面适配与主要交互

因此，这次迁移的核心目标不是“重做功能”，而是：

1. 将当前单文件大组件拆分为 uni-app 页面与组件
2. 将浏览器专属 API 替换为 uni-app 可兼容方案
3. 将当前状态驱动页面切换改造成 uni-app 路由体系

---

## 2. 当前系统主要功能

## 2.1 引导与登录模块

主要功能：

- 引导页轮播展示
- 引导页左右滑动切换
- 登录欢迎页
- 手机号登录页
- 登录状态保存

当前特征：

- 引导页使用手势滑动切换
- 登录状态使用 `localStorage` 保存

uni-app 重构建议：

- 引导页拆为 `pages/onboarding/index`
- 登录页拆为 `pages/login/welcome` 与 `pages/login/phone`
- 登录状态存储改为 `uni.setStorageSync` / `uni.getStorageSync`

---

## 2.2 首页模块

主要功能：

- 首页主题展示
- 顶部快捷入口
  - 日历
  - 历史
  - 分类
- 宫灯 3D 模型预览
- 点击进入全屏模型查看
- 首页背景音乐控制
- 首页上下滑动查看详情
- 彩灯详情展示

当前特征：

- 首页是“主视觉 + 详情区”的双层交互结构
- 3D 模型依赖 `model-viewer`
- 通过触摸滑动在首页主区域与详情区域之间切换

uni-app 重构建议：

- 首页拆为 `pages/home/index`
- 详情可以保留在首页内部，也可以拆为 `pages/detail/index`
- 3D 模型部分需要单独评估：
  - 如果 uni-app H5 端保留，可继续尝试 web-component 兼容
  - 如果要兼容更多端，建议改为 WebView、插件方案或静态演示方案

---

## 2.3 日历签到模块

主要功能：

- 花灯日历展示
- 点击日期签到
- 已签到状态展示
- 弹出式年月日滚轮选择器
- 日期对应内容展示

当前特征：

- 签到数据目前保存在前端状态中
- 日期选择器由自定义滚轮交互实现

uni-app 重构建议：

- 页面拆为 `pages/calendar/index`
- 日期弹层可拆成公共组件 `components/calendar-picker`
- 存储逻辑可先改为本地缓存，后续再接后端

---

## 2.4 历史与分类模块

主要功能：

- 彩灯历史展示页
- 彩灯分类页
- 彩扎灯种类页
- 种类收藏状态切换

当前特征：

- 分类页包含多个分类入口
- 种类页包含多个彩灯种类卡片
- 收藏状态使用前端集合管理

uni-app 重构建议：

- `pages/history/index`
- `pages/category/index`
- `pages/kinds/index`

---

## 2.5 制作主页面模块

主要功能：

- 彩灯类型切换
- 左右切换不同花灯方案
- 开始制作入口
- 进入科普流程入口

当前特征：

- 通过横向轮播切换花灯造型
- 点击开始进入 DIY 流程
- 点击科普进入工艺知识展示

uni-app 重构建议：

- `pages/make/index`
- 花灯切换组件可抽成 `components/lantern-carousel`

---

## 2.6 虚拟制作 DIY 模块

主要功能：

- 设计工序
  - 画笔擦除显示设计稿
  - 计算完成度
- 扎廊工序
  - 拖拽轮廓部件拼装骨架
- 扪衬工序
  - 涂浆糊
  - 贴灯纸
  - 计算覆盖进度
- 图案粘贴工序
  - 点击放置
  - 拖拽放置
- 装配工序
  - 点击放置灯饰
  - 拖拽装配部件
- 制作成功页
  - 成品展示
  - 保存/分享按钮
  - 成功音效

当前特征：

- 这是当前项目交互最复杂的模块
- 同时涉及：
  - `canvas`
  - `pointer` 拖拽
  - 元素命中判断
  - 状态推进
  - 音效反馈

uni-app 重构建议：

- 页面建议分拆，避免单页过重：
  - `pages/diy/design`
  - `pages/diy/frame`
  - `pages/diy/cover`
  - `pages/diy/pattern`
  - `pages/diy/assemble`
  - `pages/diy/success`
- 或者至少拆成多个子组件

重构优先级：

- 高

原因：

- 当前依赖大量浏览器事件与 DOM 几何计算
- 是 uni-app 兼容性改造的重点难点

---

## 2.7 制作科普模块

主要功能：

- 设计科普
- 扎廊科普
- 扪衬科普
- 装配科普
- 工序切换查看

当前特征：

- 以图文卡片方式展示工艺知识
- 通过标签/切换按钮切换科普阶段

uni-app 重构建议：

- `pages/science/index`
- 或分成多个子组件挂在一个科普页中

---

## 2.8 场景模块

主要功能：

- 场景入口页
- 多个场景卡片展示
- 元宵灯市场景进入
- 场景横向漫游
- 热点点击弹窗文化介绍
- 场景背景音乐
- 弹窗提示音效

当前特征：

- 目前真正完成的重点场景是“元宵灯市”
- 场景漫游本质是横向全景拖动
- 热点点击后弹出鱼灯介绍

uni-app 重构建议：

- `pages/scene/index`
- `pages/scene/festival`
- 热点弹层抽为 `components/scene-popup`

---

## 2.9 社区模块

主要功能：

- 社区首页
- 活动轮播
- 活动广场入口
- 推荐作品瀑布流展示
- 作品收藏
- 搜索与话题建议
- 活动详情页

当前特征：

- 轮播活动由本地数据驱动
- 搜索主要是本地关键词过滤
- 详情页由活动 ID 决定展示内容

uni-app 重构建议：

- `pages/community/index`
- `pages/community/plaza`
- `pages/community/detail`
- 社区卡片、搜索栏、作品卡片可抽组件

---

## 2.10 我的模块

主要功能：

- 我的主页
- 荣誉墙入口
- 荣誉弹窗
- 收藏页
- 我的作品/个人资料/设置/反馈入口展示

当前特征：

- 多数内容目前偏展示型
- 荣誉墙与收藏已具备独立页面结构

uni-app 重构建议：

- `pages/mine/index`
- `pages/mine/honor`
- `pages/mine/favorites`

---

## 2.11 底部导航模块

主要功能：

- 首页
- 制作
- 场景
- 社区
- 我的

当前特征：

- 当前为手写自定义底部导航栏
- 通过页面状态判断激活项

uni-app 重构建议：

- 如果最终采用原生 tabBar：
  - 转成 `pages.json` 中的 `tabBar`
- 如果必须保留当前岭南风格视觉：
  - 使用自定义 tabBar 或自定义底部导航组件

---

## 3. 当前公共能力与基础设施

## 3.1 资源管理

主要能力：

- 图片资源统一管理
- 音频资源统一管理
- 中文路径资源安全映射

说明：

- 项目当前使用 `publicAsset()` 处理中文资源路径兼容问题

uni-app 重构建议：

- 重新梳理静态资源目录
- 尽量统一为英文资源命名
- 避免继续依赖 H5 特有路径转换逻辑

---

## 3.2 状态管理

当前能力：

- 使用 Vue `ref/reactive/computed/watch` 管理页面状态
- 单组件集中式状态管理

uni-app 重构建议：

- 拆分为页面内状态 + 公共状态
- 必要时引入 `pinia`
- 登录状态、收藏状态、用户偏好可单独抽 store

---

## 3.3 音频控制

当前能力：

- 首页背景音乐
- 场景背景音乐
- 场景弹窗音效
- DIY 成功音效

当前实现依赖：

- `new Audio()`

uni-app 重构建议：

- H5 可保留思路
- 多端建议迁移为 `uni.createInnerAudioContext()`

---

## 3.4 手势与拖拽交互

当前能力：

- 引导页滑动
- 首页上下滑动
- 制作页横向切换
- DIY 模块拖拽与点击
- 场景横向拖动
- 日历滚轮拖动

当前实现依赖：

- `PointerEvent`
- `TouchEvent`
- `setPointerCapture`
- `releasePointerCapture`
- DOM 尺寸与坐标计算

uni-app 重构建议：

- 需要大范围替换为 uni-app 支持的事件体系
- 优先考虑：
  - `touchstart / touchmove / touchend`
  - `movable-view`
  - `scroll-view`
  - `canvas`
  - 组件化拖拽方案

---

## 4. 当前代码中已经确认存在的 Web/H5 依赖

这些是迁移到 uni-app 时需要重点替换或重构的部分：

- `window.addEventListener(...)`
- `window.setTimeout(...)`
- `window.clearTimeout(...)`
- `window.localStorage`
- `document.createElement('canvas')`
- `new Audio()`
- `new URL(track, window.location.href)`
- `HTMLCanvasElement`
- `getBoundingClientRect()`
- `PointerEvent`
- `TouchEvent`
- `setPointerCapture()`
- `releasePointerCapture()`
- `@google/model-viewer`

---

## 5. 当前代码中“已确认”和“尚未发现”的能力

## 已确认存在

- 页面切换逻辑
- 组件化 UI 思路
- 响应式状态管理
- 浏览器本地存储
- 音频播放控制
- 画布绘制与擦除逻辑
- DOM 坐标命中判断
- 外部 Web 组件集成（`model-viewer`）

## 当前代码中尚未明确发现

- `vue-router` 标准路由
- URL 参数解析主流程
- `URLSearchParams` 业务逻辑
- Kivicube / AR 外链调用代码
- 摄像头权限申请代码
- `navigator.mediaDevices.getUserMedia()` 调用

说明：

- 这些能力可能在后续版本或其他分支中存在
- 但在当前 `frontend/src/App.vue` 主实现中未明显发现

---

## 6. 适合 uni-app 的页面拆分建议

建议最少拆成以下页面：

- `pages/onboarding/index`
- `pages/login/welcome`
- `pages/login/phone`
- `pages/home/index`
- `pages/calendar/index`
- `pages/history/index`
- `pages/category/index`
- `pages/kinds/index`
- `pages/make/index`
- `pages/diy/design`
- `pages/diy/frame`
- `pages/diy/cover`
- `pages/diy/pattern`
- `pages/diy/assemble`
- `pages/diy/success`
- `pages/science/index`
- `pages/scene/index`
- `pages/scene/festival`
- `pages/community/index`
- `pages/community/plaza`
- `pages/community/detail`
- `pages/mine/index`
- `pages/mine/honor`
- `pages/mine/favorites`

---

## 7. 建议先拆的公共组件

- `components/custom-tabbar`
- `components/audio-toggle`
- `components/back-button`
- `components/calendar-picker`
- `components/lantern-carousel`
- `components/scene-popup`
- `components/community-card`
- `components/favorite-button`
- `components/process-progress`

---

## 8. 重构优先级建议

## 第一优先级：先完成页面骨架迁移

- 首页
- 制作主页面
- 场景首页
- 社区首页
- 我的首页
- 登录与引导页

目标：

- 先把 uni-app 页面结构跑起来
- 先通页面跳转和导航

## 第二优先级：迁移中等复杂交互

- 日历签到
- 社区搜索
- 收藏状态
- 荣誉弹窗
- 场景弹窗

## 第三优先级：最后重构复杂交互

- 3D 模型
- DIY 四工序
- 全景漫游拖动
- 画布擦除与拖拽命中
- 音频统一控制

---

## 9. 一句话总结

如果按 uni-app 重构，这个系统可以概括为：

**一个围绕佛山彩灯非遗文化打造的移动端交互应用，主要包含引导登录、首页 3D 展示、日历签到、彩灯分类与历史、虚拟制作四工序、工艺科普、场景漫游、社区互动和个人中心等功能模块。**
