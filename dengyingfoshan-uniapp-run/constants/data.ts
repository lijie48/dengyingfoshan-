import { assets } from './assets'
import { routes } from './routes'

export const onboardingSlides = assets.onboarding.slides

export const tabbarItems = [
  { key: 'home', route: routes.home, icon: assets.nav.home, activeIcon: assets.nav.homeActive, label: '首页' },
  { key: 'make', route: routes.make, icon: assets.nav.make, activeIcon: assets.nav.makeActive, label: '制作' },
  { key: 'scene', route: routes.scene, icon: assets.nav.scene, activeIcon: assets.nav.sceneActive, label: '场景' },
  { key: 'community', route: routes.community, icon: assets.nav.community, activeIcon: assets.nav.communityActive, label: '社区' },
  { key: 'mine', route: routes.mine, icon: assets.nav.mine, activeIcon: assets.nav.mineActive, label: '我的' },
] as const

export const lanternOptions = [
  { key: 'gaoming', name: '高明花灯', image: assets.make.gaomingImage, labelImage: assets.make.gaomingLabel },
  { key: 'palace', name: '宫灯', image: assets.make.palaceImage, labelImage: assets.make.palaceLabel },
  { key: 'melon', name: '瓜籽灯', image: assets.make.melonImage, labelImage: assets.make.melonLabel },
] as const

export const categoryCards = [
  { key: 'color', name: '彩扎灯', image: assets.category.colorLantern, description: '先接入彩扎灯分类与后续详情链路。', active: true },
  { key: 'special', name: '特艺灯', image: assets.category.specialLantern, description: '入口先保留，后续继续补内容。' },
  { key: 'folk', name: '民俗灯', image: assets.category.folkLantern, description: '入口先保留，后续继续补内容。' },
] as const

export const kindCards = [
  { key: 'palace', name: '宫灯', image: assets.kinds.palace },
  { key: 'rabbit', name: '小兔绸灯', image: assets.kinds.rabbit },
  { key: 'phoenix', name: '凤灯', image: assets.kinds.phoenix },
  { key: 'dragon', name: '龙灯', image: assets.kinds.dragon },
  { key: 'bamboo', name: '竹织灯', image: assets.kinds.bamboo },
] as const

export const scienceStages = [
  {
    key: 'design',
    title: '设计科普',
    background: assets.science.designBackground,
    illustration: assets.science.designIllustration,
    titleArt: assets.science.designTitle,
    copy: assets.science.designCopy,
    arcImage: assets.science.designArc,
    tabImages: {
      design: assets.science.designTabDesign,
      frame: assets.science.designTabFrame,
      cover: assets.science.designTabCover,
      assemble: assets.science.designTabAssemble,
    },
  },
  {
    key: 'frame',
    title: '扎廊科普',
    background: assets.science.frameBackground,
    illustration: assets.science.frameIllustration,
    titleArt: assets.science.frameTitle,
    copy: assets.science.frameCopy,
    arcImage: assets.science.frameArc,
    tabImages: {
      design: assets.science.frameTabDesign,
      frame: assets.science.frameTabFrame,
      cover: assets.science.frameTabCover,
      assemble: assets.science.frameTabAssemble,
    },
  },
  {
    key: 'cover',
    title: '扪衬科普',
    background: assets.science.coverBackground,
    illustration: assets.science.coverIllustration,
    titleArt: assets.science.coverTitle,
    copy: assets.science.coverCopy,
    arcImage: assets.science.coverArc,
    tabImages: {
      design: assets.science.coverTabDesign,
      frame: assets.science.coverTabFrame,
      cover: assets.science.coverTabCover,
      assemble: assets.science.coverTabAssemble,
    },
  },
  {
    key: 'assemble',
    title: '装配科普',
    background: assets.science.assembleBackground,
    illustration: assets.science.assembleIllustration,
    titleArt: assets.science.assembleTitle,
    copy: assets.science.assembleCopy,
    arcImage: assets.science.assembleArc,
    tabImages: {
      design: assets.science.assembleTabDesign,
      frame: assets.science.assembleTabFrame,
      cover: assets.science.assembleTabCover,
      assemble: assets.science.assembleTabAssemble,
    },
  },
] as const

export const sceneCards = [
  { key: 'festival', title: '元宵灯市', image: assets.scene.festivalCard, description: '进入元宵灯会主场景', route: routes.sceneFestival },
  { key: 'temple', title: '寺庙祈福', image: assets.scene.templeCard, description: '后续继续接入寺庙祈福互动', route: routes.scene },
  { key: 'autumn', title: '秋色巡游', image: assets.scene.autumnCard, description: '后续继续接入秋色巡游互动', route: routes.scene },
] as const

export const communityActivities = [
  {
    id: 1,
    image: assets.community.carousel1,
    title: '元宵彩灯匠人赛',
    subtitle: '专属匠人勋章，千元创作基金等奖项好礼等你来拿！',
    caption: '活动主推',
    author: '佛山彩灯社',
    likes: 328,
  },
  {
    id: 2,
    image: assets.community.carousel2,
    title: '鱼跃灯明，岁岁安康',
    subtitle: '以锦鲤、花灯与节庆意象为灵感，分享你的创作故事。',
    caption: '热门征集',
    author: '岭南灯会',
    likes: 216,
  },
  {
    id: 3,
    image: assets.community.carousel3,
    title: '灯映佛山，彩绽千年',
    subtitle: '用镜头记录灯会之夜，把佛山的年味留在社区里。',
    caption: '精选专题',
    author: '非遗行走',
    likes: 189,
  },
] as const

export const communityTopics = [
  '#我的第一盏彩灯#',
  '#非遗马灯设计大赛#',
  '#佛山彩灯传统纹样#',
  '#岭南彩灯VS其他彩灯#',
  '#晒晒我的彩灯作品#',
  '#彩灯里的岭南民俗#',
] as const

export const communityWorks = [
  { id: 1, image: assets.community.waterfall1, title: '锦鲤祈福灯', caption: '一灯一纹，一意一韵。' },
  { id: 2, image: assets.community.waterfall2, title: '花窗映月灯', caption: '一灯藏雅趣，光影见东方。' },
  { id: 3, image: assets.community.waterfall3, title: '福狮巡游灯', caption: '竹影入画，灯色成诗。' },
  { id: 4, image: assets.community.waterfall4, title: '瑞彩堂灯景', caption: '什为光影，恰成方圆。' },
] as const

export const mineEntries = [
  { key: 'favorites', title: '我的收藏', image: assets.mine.menuFavoriteIcon, route: routes.mineFavorites },
  { key: 'works', title: '我的作品', image: assets.mine.menuWorksIcon },
  { key: 'profile', title: '个人资料', image: assets.mine.menuProfileIcon },
  { key: 'settings', title: '设置', image: assets.mine.menuSettingsIcon },
  { key: 'feedback', title: '意见反馈', image: assets.mine.menuFeedbackIcon },
] as const

export const diyStages = [
  { key: 'design', route: routes.diyDesign, title: '设计工序', progress: 25, copy: '保留 canvas 擦除显稿、完成度计算与笔刷轨迹。' },
  { key: 'frame', route: routes.diyFrame, title: '扎廊工序', progress: 50, copy: '保留拖拽轮廓部件拼装骨架与命中区域判断。' },
  { key: 'cover', route: routes.diyCover, title: '扪衬工序', progress: 75, copy: '保留涂浆糊、贴灯纸、覆盖进度计算。' },
  { key: 'pattern', route: routes.diyPattern, title: '图案粘贴', progress: 75, copy: '保留点击放置与拖拽放置双路径。' },
  { key: 'assemble', route: routes.diyAssemble, title: '装配工序', progress: 100, copy: '保留点击与拖拽装配，不简化玩法。' },
  { key: 'success', route: routes.diySuccess, title: '制作成功', progress: 100, copy: '保留成品展示、保存/分享按钮和成功音效。' },
] as const
