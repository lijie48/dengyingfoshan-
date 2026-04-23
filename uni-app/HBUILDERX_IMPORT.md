# HBuilderX 导入说明

## 推荐方式

1. 在 HBuilderX 中新建一个 `uni-app` Vue3 项目
2. 选择你需要的工程类型
   建议：`Vue3 + TypeScript`
3. 保留 HBuilderX 生成的基础运行环境
4. 将当前目录中的以下内容覆盖拷入新工程

## 需要拷入的新文件和目录

- `App.vue`
- `main.ts`
- `pages.json`
- `manifest.json`
- `uni.scss`
- `pages/`
- `components/`
- `stores/`
- `utils/`
- `constants/`
- `composables/`
- `static/`

## 建议保留 HBuilderX 工程本身的内容

- `unpackage/`
- IDE 项目配置
- HBuilderX 自动生成的平台配置
- 你在 HBuilderX 中后续补充的签名、appid、打包设置

## 如果你创建的是 JavaScript 项目

建议改成 TypeScript 项目后再导入。

如果你必须保留 JS 工程，则需要：

- 将 `main.ts` 改成 `main.js`
- 去掉 `lang="ts"`
- 将类型标注逐步移除

## 当前导入后的优先验证顺序

1. `pages/onboarding/index`
2. `pages/login/welcome`
3. `pages/login/phone`
4. `pages/home/index`
5. `pages/make/index`
6. `pages/scene/index`
7. `pages/community/index`
8. `pages/mine/index`

## 高风险模块导入建议

### 不要一上来就改掉玩法

- `pages/diy/design`
- `pages/diy/frame`
- `pages/diy/cover`
- `pages/diy/pattern`
- `pages/diy/assemble`

这几页优先做：

- 资源接通
- 页面结构对齐
- 状态和部件定义迁入
- 最后再替换事件体系

## 你现在可以直接继续改的关键文件

- `constants/assets.ts`
- `constants/data.ts`
- `constants/diy.ts`
- `pages/home/index.vue`
- `pages/make/index.vue`
- `pages/scene/festival.vue`
- `pages/community/index.vue`
- `pages/diy/design.vue`
