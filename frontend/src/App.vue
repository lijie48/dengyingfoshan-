<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { publicAsset } from './utils/publicAsset'
import sceneAutumnCardImage from './assets/deploy-images/秋色巡游场景.png'
import sceneFestivalCardImage from './assets/deploy-images/元宵灯市场景.png'
import sceneBackgroundImage from './assets/deploy-images/场景背景图.png'
import sceneTempleCardImage from './assets/deploy-images/寺庙祈福场景.png'
import sceneTitleImage from './assets/deploy-images/选择场景字体设计.png'
import historyPageImage from './assets/deploy-images/历史UI界面图.png'
import iphoneStatusBarImage from './assets/app-ui/补充/Status Bar - iPhone.png'
import iphoneHomeIndicatorImage from './assets/app-ui/补充/False.png'
import mineFavoriteIconImage from './assets/app-ui/补充/我的收藏.png'
import mineWorksIconImage from './assets/app-ui/补充/我的作品.png'
import mineProfileIconImage from './assets/app-ui/补充/个人资料.png'
import mineSettingsIconImage from './assets/app-ui/补充/设置.png'
import mineFeedbackIconImage from './assets/app-ui/补充/意见反馈.png'
import calendarTopLeftDecorationImage from './assets/app-ui/补充/左上角.png'
import calendarBottomRightDecorationImage from './assets/app-ui/补充/右下角.png'
import authLogoImage from './assets/app-ui/补充/logo.png'
import onboardingNextButtonImage from './assets/app-ui/补充/下一个.png'
import onboarding1BackgroundImage from './assets/app-ui/引导页/引导页1UI界面图/引导页1背景图.png'
import onboarding1LanternImage from './assets/app-ui/引导页/引导页1UI界面图/彩灯1.png'
import onboarding1SloganImage from './assets/app-ui/引导页/引导页1UI界面图/标语1.png'
import onboarding1CirclePrimaryImage from './assets/app-ui/引导页/引导页1UI界面图/圆圈1.png'
import onboarding1CircleSecondaryImage from './assets/app-ui/引导页/引导页1UI界面图/圆圈2.png'
import onboarding2BackgroundImage from './assets/app-ui/引导页/引导页2UI界面图/引导页2背景图.png'
import onboarding2LanternImage from './assets/app-ui/引导页/引导页2UI界面图/彩灯2.png'
import onboarding2SloganImage from './assets/app-ui/引导页/引导页2UI界面图/标语2.png'
import onboarding2CirclePrimaryImage from './assets/app-ui/引导页/引导页2UI界面图/圆圈1.png'
import onboarding2CircleSecondaryImage from './assets/app-ui/引导页/引导页2UI界面图/圆圈2.png'
import onboarding3BackgroundImage from './assets/app-ui/引导页/引导页3UI界面图/引导页3背景图.png'
import onboarding3LanternImage from './assets/app-ui/引导页/引导页3UI界面图/彩灯3.png'
import onboarding3SloganImage from './assets/app-ui/引导页/引导页3UI界面图/标语3.png'
import onboarding3CirclePrimaryImage from './assets/app-ui/引导页/引导页3UI界面图/圆圈1.png'
import onboarding3CircleSecondaryImage from './assets/app-ui/引导页/引导页3UI界面图/圆圈2.png'
import onboardingIndicatorActiveImage from './assets/app-ui/引导页/引导页1UI界面图/轮播图组件1.png'
import onboardingIndicatorInactiveImage from './assets/app-ui/引导页/引导页1UI界面图/轮播图组件2.png'
import bottomNavBackgroundImage from './assets/app-ui/重新整理部分（音频）/导航栏/导航栏背景.png'
import bottomNavHomeImage from './assets/app-ui/重新整理部分（音频）/导航栏/首页（点击前）.png'
import bottomNavHomeActiveImage from './assets/app-ui/重新整理部分（音频）/导航栏/首页（点击后）.png'
import bottomNavMakeImage from './assets/app-ui/重新整理部分（音频）/导航栏/制作（点击前）.png'
import bottomNavMakeActiveImage from './assets/app-ui/重新整理部分（音频）/导航栏/制作（点击后）.png'
import bottomNavSceneImage from './assets/app-ui/重新整理部分（音频）/导航栏/场景（点击前）.png'
import bottomNavSceneActiveImage from './assets/app-ui/重新整理部分（音频）/导航栏/场景（点击后）.png'
import bottomNavCommunityImage from './assets/app-ui/重新整理部分（音频）/导航栏/社区（点击前）.png'
import bottomNavCommunityActiveImage from './assets/app-ui/重新整理部分（音频）/导航栏/社区（点击后）.png'
import bottomNavMineImage from './assets/app-ui/重新整理部分（音频）/导航栏/我的（点击前）.png'
import bottomNavMineActiveImage from './assets/app-ui/重新整理部分（音频）/导航栏/我的（点击后）.png'
import homePlateImage from './assets/app-ui/重新整理部分（音频）/首页和场景改动/首页（宫灯）.png'
import audioPlayButtonImage from './assets/app-ui/重新整理部分（音频）/首页和场景改动/开始.png'
import audioPauseButtonImage from './assets/app-ui/重新整理部分（音频）/首页和场景改动/暂停.png'
import homeBackgroundTrack from './assets/app-ui/重新整理部分（音频）/音频/首页古风歌曲（循环）.MP3'
import sceneBackgroundTrack from './assets/app-ui/重新整理部分（音频）/音频/场景背景音乐（循环）.MP3'
import scenePopupTrack from './assets/app-ui/重新整理部分（音频）/音频/场景弹窗音效（不循环）.MP3'
import diyStepSuccessTrack from './assets/app-ui/重新整理部分（音频）/音频/成功（不循环）.MP3'
import diyFinalSuccessTrack from './assets/app-ui/重新整理部分（音频）/音频/制作成功音频（不循环）.MP3'

type Page =
  | 'onboarding'
  | 'loginWelcome'
  | 'loginPhone'
  | 'home'
  | 'calendar'
  | 'history'
  | 'category'
  | 'kinds'
  | 'make'
  | 'scene'
  | 'sceneFestival'
  | 'community'
  | 'communityPlaza'
  | 'communityDetail'
  | 'mine'
  | 'honorWall'
  | 'favorites'
  | 'diy'
  | 'science'

type LanternOption = {
  key: string
  name: string
  image: string
  labelImage: string
}

type CategoryCard = {
  key: string
  name: string
  image: string
  description: string
  active?: boolean
}

type KindCard = {
  key: string
  name: string
  image: string
}

type DiyStage = {
  key: string
  title: string
  subtitle: string
  group: string
  background: string
  preview: string
  progress: number
}

type FramePieceKey = 'outline1' | 'outline2' | 'outline3'
type PatternPieceKey = 'pattern1' | 'pattern2' | 'pattern3' | 'pattern4'
type AssemblePieceKey = 'piece1' | 'piece2' | 'piece3' | 'piece4'
type AssembleTargetKey = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomCenter'

type ScienceStage = {
  key: 'design' | 'frame' | 'cover' | 'assemble'
  title: string
  background: string
  illustration: string
  titleArt: string
  copy: string
  arcImage: string
  tabImages: Record<'design' | 'frame' | 'cover' | 'assemble', string>
}

type SceneCard = {
  key: string
  title: string
  image: string
  description: string
}

type ActivityCard = {
  id: number
  image: string
  title: string
  subtitle: string
  caption: string
  author: string
  likes: number
}

type CommunityWorkCard = {
  id: number
  image: string
  title: string
  caption: string
}

type BottomNavItem = {
  key: 'home' | 'make' | 'scene' | 'community' | 'mine'
  label: string
  icon: string
  activeIcon: string
}

type BackgroundAudioKey = 'home' | 'scene'

type OnboardingSlide = {
  key: 'slide-1' | 'slide-2' | 'slide-3'
  background: string
  lantern: string
  slogan: string
  circlePrimary: string
  circleSecondary: string
  sloganAlt: string
}

type CalendarWheel = 'year' | 'month' | 'day'

const SHARED_BACK_BUTTON_PATH = '/ui/calendar/返回按键.png'
const LOGIN_STORAGE_KEY = 'dengyao-authenticated'
const asset = (path: string) => publicAsset(path)
const FESTIVAL_TRACK_WIDTH = 4.2
const FESTIVAL_MAX_PAN_PERCENT = 76.2
const CALENDAR_PICKER_ITEM_HEIGHT = 46
const HOME_MODEL_FOCUS_DURATION = 520
const HOME_MODEL_TAP_THRESHOLD = 12
const COMMUNITY_CAROUSEL_AUTOPLAY = false
const DESIGN_CANVAS_WIDTH = 859
const DESIGN_CANVAS_HEIGHT = 1157
const DESIGN_BRUSH_RADIUS = 44
const DESIGN_REVEAL_GRID_SIZE = 28
const DESIGN_REVEAL_COLUMNS = Math.ceil(DESIGN_CANVAS_WIDTH / DESIGN_REVEAL_GRID_SIZE)
const DESIGN_REVEAL_ROWS = Math.ceil(DESIGN_CANVAS_HEIGHT / DESIGN_REVEAL_GRID_SIZE)
const DESIGN_REVEAL_CELL_COUNT = DESIGN_REVEAL_COLUMNS * DESIGN_REVEAL_ROWS
const DESIGN_COMPLETE_THRESHOLD = 0.72
const COVER_CANVAS_WIDTH = 1236
const COVER_CANVAS_HEIGHT = 1287
const COVER_BRUSH_RADIUS = 54
const COVER_REVEAL_GRID_SIZE = 30
const COVER_REVEAL_COLUMNS = Math.ceil(COVER_CANVAS_WIDTH / COVER_REVEAL_GRID_SIZE)
const COVER_REVEAL_ROWS = Math.ceil(COVER_CANVAS_HEIGHT / COVER_REVEAL_GRID_SIZE)
const COVER_MASK_ALPHA_THRESHOLD = 10
const COVER_COMPLETE_THRESHOLD = 0.66

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate()
}

function getMonthWindow(center: number) {
  return [center === 1 ? 12 : center - 1, center, center === 12 ? 1 : center + 1]
}

function getBoundedWindow(center: number, min: number, max: number) {
  if (max - min < 2) {
    return Array.from({ length: 3 }, (_, index) => clamp(min + index, min, max))
  }

  const start = clamp(center - 1, min, max - 2)
  return [start, start + 1, start + 2]
}

function normalizeCommunityKeyword(value: string) {
  return value.replace(/#/g, '').replace(/\s+/g, '').toLowerCase()
}

const assets = {
  auth: {
    welcomeBackground: asset('/ui/auth/登录页1背景图.png'),
    welcomeLogo: authLogoImage,
    phoneLogin: asset('/ui/auth/手机号登录.png'),
    wechatLogin: asset('/ui/auth/微信登录.png'),
    qqLogin: asset('/ui/auth/qq登录.png'),
    phoneBackground: asset('/ui/auth/登录页2背景图.png'),
    phoneLogo: authLogoImage,
    phoneIcon: asset('/ui/auth/电话图标.png'),
    lockIcon: asset('/ui/auth/密码图标.png'),
    phonePlaceholder: asset('/ui/auth/请输入手机号.png'),
    passwordPlaceholder: asset('/ui/auth/请输入密码.png'),
    inputFilled: asset('/ui/auth/输入后.png'),
    submit: asset('/ui/auth/登录按钮.png'),
  },
  onboarding: {
    indicatorActive: onboardingIndicatorActiveImage,
    indicatorInactive: onboardingIndicatorInactiveImage,
    nextButton: onboardingNextButtonImage,
  },
  shared: {
    backButton: asset(SHARED_BACK_BUTTON_PATH),
  },
  audio: {
    playButton: audioPlayButtonImage,
    pauseButton: audioPauseButtonImage,
    homeTrack: homeBackgroundTrack,
    sceneTrack: sceneBackgroundTrack,
    scenePopupTrack,
    diyStepSuccessTrack,
    diyFinalSuccessTrack,
  },
  model: asset('/models/宫灯（首页放这个的模型就好，其他不用放）.glb'),
  home: {
    background: asset('/ui/home/首页背景图.png'),
    calendarIcon: asset('/ui/home/日历图标.png'),
    historyIcon: asset('/ui/home/历史图标.png'),
    categoryIcon: asset('/ui/home/种类图标.png'),
    plate: homePlateImage,
    scrollHint: asset('/ui/home/底部下滑提示语.png'),
  },
  nav: {
    background: bottomNavBackgroundImage,
    home: bottomNavHomeImage,
    homeActive: bottomNavHomeActiveImage,
    make: bottomNavMakeImage,
    makeActive: bottomNavMakeActiveImage,
    scene: bottomNavSceneImage,
    sceneActive: bottomNavSceneActiveImage,
    community: bottomNavCommunityImage,
    communityActive: bottomNavCommunityActiveImage,
    mine: bottomNavMineImage,
    mineActive: bottomNavMineActiveImage,
  },
  calendar: {
    background: asset('/ui/calendar/制作背景图.png'),
    title: asset('/ui/calendar/顶部字体.png'),
    dayPending: asset('/ui/calendar/签到前.png'),
    daySigned: asset('/ui/calendar/签到后.png'),
    pickerPanel: asset('/ui/calendar/Group 9047.png'),
    detail17: asset('/ui/calendar/日历下部分（17号）.png'),
    detail18: asset('/ui/calendar/日历下部分（18号）.png'),
    topLeftDecoration: calendarTopLeftDecorationImage,
    bottomRightDecoration: calendarBottomRightDecorationImage,
  },
  history: {
    background: historyPageImage,
  },
  category: {
    background: asset('/ui/category/分类背景图.png'),
    colorLantern: asset('/ui/category/彩扎灯.png'),
    folkLantern: asset('/ui/category/民俗灯.png'),
    specialLantern: asset('/ui/category/特艺灯.png'),
  },
  kinds: {
    background: asset('/ui/kinds/彩扎灯种类背景图.png'),
    favoriteOff: asset('/ui/kinds/收藏前.png'),
    favoriteOn: asset('/ui/kinds/收藏后.png'),
    palace: asset('/ui/kinds/宫灯.png'),
    rabbit: asset('/ui/kinds/小兔绸灯.png'),
    phoenix: asset('/ui/kinds/凤灯.png'),
    dragon: asset('/ui/kinds/龙灯.png'),
    bamboo: asset('/ui/kinds/竹织灯.png'),
  },
  detail: {
    background: asset('/ui/detail/彩灯详情页背景图.png'),
    backButton: asset('/ui/detail/返回按键.png'),
    title: asset('/ui/detail/顶部字体.png'),
    lamp: asset('/ui/detail/宫灯.png'),
    tags: asset('/ui/detail/标签.png'),
    intro: asset('/ui/detail/宫灯介绍.png'),
    features: asset('/ui/detail/造型特征.png'),
  },
  make: {
    background: asset('/ui/make/main/制作背景图.png'),
    title: asset('/ui/make/main/顶部（选择花灯）.png'),
    processButton: asset('/ui/make/main/制作过程按键.png'),
    startButton: asset('/ui/make/main/开始制作字体设计.png'),
    leftArrow: asset('/ui/make/diy/frame/选择按键（左）.png'),
    rightArrow: asset('/ui/make/diy/frame/选择按键（右）.png'),
  },
  process: {
    backButton: asset(SHARED_BACK_BUTTON_PATH),
    leftArrow: asset('/ui/make/diy/frame/选择按键（左）.png'),
    rightArrow: asset('/ui/make/diy/frame/选择按键（右）.png'),
    scienceArc: asset('/ui/make/science/design/圆弧选择.png'),
    design: {
      background: asset('/ui/make/diy/design/背景图.png'),
      title: asset('/ui/make/diy/design/顶部字体设计（设计）.png'),
      backButton: asset('/ui/make/diy/design/返回按键.png'),
      nextButton: asset('/ui/make/diy/design/选择按键.png'),
      progress: asset('/ui/make/diy/design/25%的进度条.png'),
      prompt: asset('/ui/make/diy/design/提示词.png'),
      brushIdle: asset('/ui/make/diy/design/笔+按键.png'),
      brushActive: asset('/ui/make/diy/design/笔的按键.png'),
      brushCursor: asset('/ui/make/diy/design/笔.png'),
      paperBefore: asset('/ui/make/diy/design/设计图纸（绘画前）.png'),
      paperAfter: asset('/ui/make/diy/design/设计图纸（绘画后）.png'),
    },
    frame: {
      background: asset('/ui/make/diy/frame/扎廊背景图.png'),
      title: asset('/ui/make/diy/frame/顶部字体设计（扎廊）.png'),
      backButton: asset('/ui/make/diy/frame/返回按键.png'),
      leftArrow: asset('/ui/make/diy/frame/选择按键（左）.png'),
      rightArrow: asset('/ui/make/diy/frame/选择按键（右）.png'),
      progress: asset('/ui/make/diy/frame/50%的进度条.png'),
      previewBefore: asset('/ui/make/diy/frame/扎廊（完成前）.png'),
      previewAfter: asset('/ui/make/diy/frame/扎廊（完成后前）.png'),
      nextStepButton: asset('/ui/make/diy/frame/下一步.png'),
      outline1Button: asset('/ui/make/diy/frame/轮廓1+按键.png'),
      outline2Button: asset('/ui/make/diy/frame/轮廓2+按键.png'),
      outline3Button: asset('/ui/make/diy/frame/轮廓3+按键.png'),
      outline1: asset('/ui/make/diy/frame/轮廓1.png'),
      outline2: asset('/ui/make/diy/frame/轮廓2.png'),
      outline3: asset('/ui/make/diy/frame/轮廓3.png'),
    },
    cover: {
      background: asset('/ui/make/diy/cover-brush/扪衬背景图.png'),
      title: asset('/ui/make/diy/cover-brush/顶部字体设计（扪衬）.png'),
      backButton: asset('/ui/make/diy/cover-brush/返回按键.png'),
      leftArrow: asset('/ui/make/diy/frame/选择按键（左）.png'),
      rightArrow: asset('/ui/make/diy/frame/选择按键（右）.png'),
      progress: asset('/ui/make/diy/cover-brush/75%的进度条.png'),
      baseFigure: asset('/ui/make/diy/frame/扎廊（完成后前）.png'),
      glueFigure: asset('/ui/make/diy/cover-brush/制作（扪衬涂浆糊）.png'),
      paperFigure: asset('/ui/make/diy/cover-brush/制作（扪衬贴灯纸）.png'),
      glueButton: asset('/ui/make/diy/cover-brush/浆糊+按键.png'),
      paperButton: asset('/ui/make/diy/cover-brush/灯纸+按键.png'),
      glueCursor: asset('/ui/make/diy/cover-brush/浆糊.png'),
      paperCursor: asset('/ui/make/diy/cover-brush/灯纸.png'),
      previewStep1: asset('/ui/make/diy/cover-brush/扪衬UI界面图（完成前1）.png'),
      previewStep2: asset('/ui/make/diy/cover-brush/扪衬UI界面图（完成前2）.png'),
    },
    coverPattern: {
      background: asset('/ui/make/diy/cover-pattern/扪衬背景图.png'),
      title: asset('/ui/make/diy/cover-pattern/顶部字体设计（扪衬）.png'),
      backButton: asset('/ui/make/diy/cover-pattern/返回按键.png'),
      leftArrow: asset('/ui/make/diy/cover-pattern/选择按键（左）.png'),
      rightArrow: asset('/ui/make/diy/cover-pattern/选择按键（右）.png'),
      progress: asset('/ui/make/diy/cover-pattern/75%的进度条.png'),
      patternFigure: asset('/ui/make/diy/cover-pattern/制作（扪衬粘图案）.png'),
      finishedFigure: asset('/ui/make/diy/cover-pattern/制作（扪衬完成后）.png'),
      nextStepButton: asset('/ui/make/diy/cover-pattern/下一步.png'),
      pattern1Button: asset('/ui/make/diy/cover-pattern/图案1+按键.png'),
      pattern2Button: asset('/ui/make/diy/cover-pattern/图案2+按键.png'),
      pattern3Button: asset('/ui/make/diy/cover-pattern/图案3+按键.png'),
      pattern4Button: asset('/ui/make/diy/cover-pattern/图案4+按键.png'),
      pattern1Cursor: asset('/ui/make/diy/cover-pattern/图案1.png'),
      pattern2Cursor: asset('/ui/make/diy/cover-pattern/图案2.png'),
      pattern3Cursor: asset('/ui/make/diy/cover-pattern/图案3.png'),
      pattern4Cursor: asset('/ui/make/diy/cover-pattern/图案4.png'),
    },
    assemble: {
      background: asset('/ui/make/diy/assemble/装配背景图.png'),
      title: asset('/ui/make/diy/assemble/顶部字体设计（装配）.png'),
      backButton: asset('/ui/make/diy/assemble/返回按键.png'),
      leftArrow: asset('/ui/make/diy/assemble/选择按键（左）.png'),
      progress: asset('/ui/make/diy/assemble/100%的进度条.png'),
      figureBefore: asset('/ui/make/diy/assemble/制作（装配完成前）.png'),
      figureAfter: asset('/ui/make/diy/assemble/制作（装配完成后）.png'),
      completeButton: asset('/ui/make/diy/assemble/完成按键.png'),
      piece1Button: asset('/ui/make/diy/assemble/图案1+按键.png'),
      piece2Button: asset('/ui/make/diy/assemble/图案2+按键.png'),
      piece3Button: asset('/ui/make/diy/assemble/图案3+按键.png'),
      piece4Button: asset('/ui/make/diy/assemble/图案4+按键.png'),
      piece1Cursor: asset('/ui/make/diy/assemble/图案1.png'),
      piece2Cursor: asset('/ui/make/diy/assemble/图案2.png'),
      piece3Cursor: asset('/ui/make/diy/assemble/图案3.png'),
      piece4Cursor: asset('/ui/make/diy/assemble/图案4.png'),
    },
    success: {
      background: asset('/ui/make/diy/success/制作成功背景图.png'),
      backButton: asset('/ui/make/diy/success/返回按键.png'),
      backgroundElement: asset('/ui/make/diy/success/背景元素.png'),
      fireworks: asset('/ui/make/diy/success/烟花.png'),
      finalLantern: asset('/ui/make/diy/success/制作的最终彩灯.png'),
      title: asset('/ui/make/diy/success/制作成功字体设计.png'),
      saveButton: asset('/ui/make/diy/success/保存按键.png'),
      shareButton: asset('/ui/make/diy/success/分享按键.png'),
    },
  },
  scene: {
    background: sceneBackgroundImage,
    title: sceneTitleImage,
    festivalCard: sceneFestivalCardImage,
    templeCard: sceneTempleCardImage,
    autumnCard: sceneAutumnCardImage,
    festivalBackground: asset('/ui/scene/festival/background-base.png'),
    festivalOverlay: asset('/ui/scene/festival/overlay.png'),
    festivalPopup: asset('/ui/scene/festival/popup.png'),
    festivalClose: asset('/ui/scene/festival/close.png'),
    festivalBack: asset('/ui/scene/festival/back.png'),
    festivalTitle: asset('/ui/scene/festival/title.png'),
    festivalHotspot: asset('/ui/scene/festival/hotspot.png'),
  },
  community: {
    mainBackground: asset('/ui/community/optimized/main-background.jpg'),
    plazaBackground: asset('/ui/community/plaza/活动广场背景图.png'),
    entryPlaza: asset('/ui/community/main/活动广场.png'),
    entryNews: asset('/ui/community/main/传承动态.png'),
    recommendTitle: asset('/ui/community/main/推荐作品.png'),
    rankTitle: asset('/ui/community/main/排行榜.png'),
    favoriteOff: asset('/ui/community/main/收藏前.png'),
    favoriteOn: asset('/ui/community/main/收藏后.png'),
    waterfall1: asset('/ui/community/optimized/waterfall-1.jpg'),
    waterfall2: asset('/ui/community/optimized/waterfall-2.jpg'),
    waterfall3: asset('/ui/community/optimized/waterfall-3.jpg'),
    waterfall4: asset('/ui/community/optimized/waterfall-4.jpg'),
    plazaBack: asset('/ui/community/plaza/返回按键.png'),
    plazaTitle: asset('/ui/community/plaza/顶部字体.png'),
    plazaSearchIcon: asset('/ui/community/plaza/搜索图标.png'),
    plazaHotTitle: asset('/ui/community/plaza/热门话题.png'),
    plazaAllTitle: asset('/ui/community/plaza/全部活动.png'),
    detailBack: asset('/ui/community/detail/返回按键.png'),
    detailTitle: asset('/ui/community/detail/顶部字体.png'),
    detailMainTitle: asset('/ui/community/detail/标题.png'),
    detailMeta: asset('/ui/community/detail/发布人和时间.png'),
    detailHero: asset('/ui/community/detail/插图1.png'),
    detailThemeTitle: asset('/ui/community/detail/主题内容（标题）.png'),
    detailThemeBody: asset('/ui/community/detail/主题内容.png'),
    detailTimeTitle: asset('/ui/community/detail/活动时间（标题）.png'),
    detailTimeBody: asset('/ui/community/detail/活动时间.png'),
    detailPrizeTitle: asset('/ui/community/detail/专属奖励（标题）.png'),
    detailPrizeBody: asset('/ui/community/detail/专属奖励内容.png'),
    detailPrizeImage: asset('/ui/community/detail/插图2.png'),
    detailJoinTitle: asset('/ui/community/detail/参与方式（标题）.png'),
    detailJoinBody: asset('/ui/community/detail/参与方式.png'),
  },
  mine: {
    background: asset('/ui/mine/components/mine-background.png'),
    profile: asset('/ui/mine/components/mine-profile.png'),
    honorCard: asset('/ui/mine/components/mine-honor-card.png'),
    honorEntry: asset('/ui/mine/components/mine-honor-entry.png'),
    menuFavoriteIcon: mineFavoriteIconImage,
    menuWorksIcon: mineWorksIconImage,
    menuProfileIcon: mineProfileIconImage,
    menuSettingsIcon: mineSettingsIconImage,
    menuFeedbackIcon: mineFeedbackIconImage,
    honorWallScreen: asset('/ui/mine/mine-honor-wall.png'),
    honorPopup: asset('/ui/mine/mine-honor-popup.png'),
    honorClose: asset('/ui/mine/mine-honor-close.png'),
    favoritesScreen: asset('/ui/mine/mine-favorites.png'),
  },
}

const currentPage = ref<Page>('onboarding')
const backgroundMusicPaused = reactive<Record<BackgroundAudioKey, boolean>>({
  home: false,
  scene: false,
})
const onboardingSlideIndex = ref(0)
const onboardingDragOffsetX = ref(0)
const onboardingPointerId = ref<number | null>(null)
const onboardingViewportWidth = ref(0)
const onboardingViewportHeight = ref(0)
const onboardingStartX = ref(0)
const onboardingStartTime = ref(0)
const onboardingDragging = ref(false)
const onboardingViewportRef = ref<HTMLElement | null>(null)
const phone = ref('')
const password = ref('')
const selectedYear = ref(2026)
const selectedMonth = ref(3)
const selectedDate = ref(18)
const signedDates = ref(new Set<number>([17, 18]))
const favoriteKinds = ref(new Set<string>())
const makeLanternIndex = ref(1)
const diyStageIndex = ref(0)
const scienceStageIndex = ref(0)
const homeModelOpen = ref(false)
const homeModelOpening = ref(false)
const homePanelIndex = ref(0)
const homeTouchStartY = ref(0)
const homeTouchDragY = ref(0)
const homeTouching = ref(false)
const homeHintPointerId = ref<number | null>(null)
const scenePopupOpen = ref(false)
const honorPopupOpen = ref(false)
const calendarPickerOpen = ref(false)
const notice = ref('')
const communitySlideIndex = ref(0)
const communitySearchQuery = ref('')
const communitySearchFocused = ref(false)
const communityDetailBackTarget = ref<Page>('community')
const communityPlazaSearchRef = ref<HTMLInputElement | null>(null)
const makeCarouselRef = ref<HTMLElement | null>(null)
const makeDragStartX = ref(0)
const makeDragOffsetX = ref(0)
const makeDragPointerId = ref<number | null>(null)
const makeDragMoved = ref(false)
const designCanvasRef = ref<HTMLCanvasElement | null>(null)
const designBrushActive = ref(false)
const designDrawing = ref(false)
const designPointerId = ref<number | null>(null)
const designRevealProgress = ref(0)
const designCompleted = ref(false)
const designBrushVisible = ref(false)
const designBrushPreviewX = ref(0)
const designBrushPreviewY = ref(0)
const coverCanvasRef = ref<HTMLCanvasElement | null>(null)
const coverTool = ref<'glue' | 'paper' | null>(null)
const coverPhase = ref<'glue' | 'paper' | 'done'>('glue')
const coverDrawing = ref(false)
const coverPointerId = ref<number | null>(null)
const coverCursorVisible = ref(false)
const coverCursorX = ref(0)
const coverCursorY = ref(0)
const coverGlueProgress = ref(0)
const coverPaperProgress = ref(0)
const coverPatternStageRef = ref<HTMLElement | null>(null)
const coverPatternDropZoneRef = ref<HTMLElement | null>(null)
const coverPatternSelectedPiece = ref<PatternPieceKey | null>(null)
const coverPatternCursorVisible = ref(false)
const coverPatternCursorX = ref(0)
const coverPatternCursorY = ref(0)
const coverPatternDraggingPiece = ref<PatternPieceKey | null>(null)
const coverPatternDragPointerId = ref<number | null>(null)
const coverPatternDragX = ref(0)
const coverPatternDragY = ref(0)
const coverPatternDragOffsetX = ref(0)
const coverPatternDragOffsetY = ref(0)
const coverPatternDragWidth = ref(0)
const coverPatternDragHeight = ref(0)
const assembleStageRef = ref<HTMLElement | null>(null)
const assembleFigureRef = ref<HTMLElement | null>(null)
const assembleSelectedPiece = ref<AssemblePieceKey | null>(null)
const assembleCursorVisible = ref(false)
const assembleCursorX = ref(0)
const assembleCursorY = ref(0)
const assembleDraggingPiece = ref<AssemblePieceKey | null>(null)
const assembleDragPointerId = ref<number | null>(null)
const assembleDragX = ref(0)
const assembleDragY = ref(0)
const assembleDragOffsetX = ref(0)
const assembleDragOffsetY = ref(0)
const assembleDragWidth = ref(0)
const assembleDragHeight = ref(0)
const frameStageRef = ref<HTMLElement | null>(null)
const frameDropZoneRef = ref<HTMLElement | null>(null)
const frameDraggingPiece = ref<FramePieceKey | null>(null)
const frameDragPointerId = ref<number | null>(null)
const frameDragX = ref(0)
const frameDragY = ref(0)
const frameDragOffsetX = ref(0)
const frameDragOffsetY = ref(0)
const frameDragWidth = ref(0)
const frameDragHeight = ref(0)
const frameSolvedTransition = ref(false)
const framePiecePlaced = reactive<Record<FramePieceKey, boolean>>({
  outline1: false,
  outline2: false,
  outline3: false,
})
const coverPatternPieceUsed = reactive<Record<PatternPieceKey, boolean>>({
  pattern1: false,
  pattern2: false,
  pattern3: false,
  pattern4: false,
})
const coverPatternSidesPlaced = reactive<Record<'left' | 'right', boolean>>({
  left: false,
  right: false,
})
const assemblePlacedTargets = reactive<Record<AssembleTargetKey, boolean>>({
  topLeft: false,
  topRight: false,
  bottomLeft: false,
  bottomCenter: false,
})
const sceneFestivalStageRef = ref<HTMLElement | null>(null)
const scenePanPercent = ref(0)
const sceneDragStartX = ref(0)
const sceneDragStartPercent = ref(0)
const scenePointerId = ref<number | null>(null)
const sceneDragging = ref(false)
const calendarYearWheelRef = ref<HTMLElement | null>(null)
const calendarMonthWheelRef = ref<HTMLElement | null>(null)
const calendarDayWheelRef = ref<HTMLElement | null>(null)
let backgroundAudio: HTMLAudioElement | null = null

function getBackgroundAudioKey(page: Page): BackgroundAudioKey | null {
  if (page === 'home') {
    return 'home'
  }

  if (page === 'scene' || page === 'sceneFestival') {
    return 'scene'
  }

  return null
}

const currentBackgroundAudioKey = computed(() => getBackgroundAudioKey(currentPage.value))
const musicPaused = computed(() => {
  const key = currentBackgroundAudioKey.value
  return key ? backgroundMusicPaused[key] : false
})
const musicToggleIcon = computed(() => (musicPaused.value ? assets.audio.playButton : assets.audio.pauseButton))
const musicToggleAlt = computed(() => (musicPaused.value ? '播放背景音乐' : '暂停背景音乐'))

function getBackgroundTrack(page: Page) {
  const key = getBackgroundAudioKey(page)

  if (key === 'home') {
    return assets.audio.homeTrack
  }

  if (key === 'scene') {
    return assets.audio.sceneTrack
  }

  return null
}

function ensureBackgroundAudio() {
  if (backgroundAudio) {
    return backgroundAudio
  }

  const audio = new Audio()
  audio.preload = 'auto'
  backgroundAudio = audio
  return audio
}

async function syncBackgroundAudio() {
  if (typeof window === 'undefined') {
    return
  }

  const audioKey = currentBackgroundAudioKey.value
  const track = getBackgroundTrack(currentPage.value)

  if (!track || (audioKey !== null && backgroundMusicPaused[audioKey])) {
    backgroundAudio?.pause()
    return
  }

  const audio = ensureBackgroundAudio()
  const resolvedTrack = new URL(track, window.location.href).href

  if (audio.src !== resolvedTrack) {
    audio.src = track
  }

  audio.loop = true

  try {
    await audio.play()
  } catch {
    // Autoplay may be blocked until the user interacts with the page.
  }
}

function toggleMusicPlayback() {
  const key = currentBackgroundAudioKey.value

  if (!key) {
    return
  }

  backgroundMusicPaused[key] = !backgroundMusicPaused[key]
  void syncBackgroundAudio()
}

function playEffect(source: string) {
  if (typeof window === 'undefined') {
    return
  }

  const audio = new Audio(source)
  audio.preload = 'auto'
  void audio.play().catch(() => {
    // Ignore playback failures caused by browser autoplay rules.
  })
}

function playDiyCompletionEffect(type: 'step' | 'final' = 'step') {
  playEffect(type === 'final' ? assets.audio.diyFinalSuccessTrack : assets.audio.diyStepSuccessTrack)
}

function advanceDiyStage(nextStage: number, completionEffect: 'step' | 'final' | 'none' = 'none') {
  diyStageIndex.value = nextStage

  if (completionEffect !== 'none') {
    playDiyCompletionEffect(completionEffect)
  }
}

function resumeBackgroundAudioFromGesture() {
  const key = currentBackgroundAudioKey.value

  if (key !== null && !backgroundMusicPaused[key]) {
    void syncBackgroundAudio()
  }
}

const bottomNavItems: BottomNavItem[] = [
  { key: 'home', label: '首页', icon: assets.nav.home, activeIcon: assets.nav.homeActive },
  { key: 'make', label: '制作', icon: assets.nav.make, activeIcon: assets.nav.makeActive },
  { key: 'scene', label: '场景', icon: assets.nav.scene, activeIcon: assets.nav.sceneActive },
  { key: 'community', label: '社区', icon: assets.nav.community, activeIcon: assets.nav.communityActive },
  { key: 'mine', label: '我的', icon: assets.nav.mine, activeIcon: assets.nav.mineActive },
]

const onboardingSlides: OnboardingSlide[] = [
  {
    key: 'slide-1',
    background: onboarding1BackgroundImage,
    lantern: onboarding1LanternImage,
    slogan: onboarding1SloganImage,
    circlePrimary: onboarding1CirclePrimaryImage,
    circleSecondary: onboarding1CircleSecondaryImage,
    sloganAlt: '赏佛山灯韵，品岭南雅趣',
  },
  {
    key: 'slide-2',
    background: onboarding2BackgroundImage,
    lantern: onboarding2LanternImage,
    slogan: onboarding2SloganImage,
    circlePrimary: onboarding2CirclePrimaryImage,
    circleSecondary: onboarding2CircleSecondaryImage,
    sloganAlt: '手作非遗灯，悟千年匠心',
  },
  {
    key: 'slide-3',
    background: onboarding3BackgroundImage,
    lantern: onboarding3LanternImage,
    slogan: onboarding3SloganImage,
    circlePrimary: onboarding3CirclePrimaryImage,
    circleSecondary: onboarding3CircleSecondaryImage,
    sloganAlt: '游上元灯境，赏民俗风华',
  },
]

const calendarLeadingEmptyCells = 2
const calendarGridSlots = 35

const calendarContentMap = {
  17: {
    image: assets.calendar.detail17,
  },
  18: {
    image: assets.calendar.detail18,
  },
}

const categoryCards: CategoryCard[] = [
  {
    key: 'color',
    name: '彩扎灯',
    image: assets.category.colorLantern,
    description: '先接入彩扎灯分类与后续详情链路。',
    active: true,
  },
  {
    key: 'special',
    name: '特艺灯',
    image: assets.category.specialLantern,
    description: '入口先保留，后续继续补内容。',
  },
  {
    key: 'folk',
    name: '民俗灯',
    image: assets.category.folkLantern,
    description: '入口先保留，后续继续补内容。',
  },
]

const kindCards: KindCard[] = [
  { key: 'palace', name: '宫灯', image: assets.kinds.palace },
  { key: 'rabbit', name: '小兔绸灯', image: assets.kinds.rabbit },
  { key: 'phoenix', name: '凤灯', image: assets.kinds.phoenix },
  { key: 'dragon', name: '龙灯', image: assets.kinds.dragon },
  { key: 'bamboo', name: '竹织灯', image: assets.kinds.bamboo },
]

const lanternOptions: LanternOption[] = [
  {
    key: 'gaoming',
    name: '高明花灯',
    image: asset('/ui/make/main/高明花灯造型.png'),
    labelImage: asset('/ui/make/main/Group 9008.png'),
  },
  {
    key: 'palace',
    name: '宫灯',
    image: asset('/ui/make/main/宫灯造型.png'),
    labelImage: asset('/ui/make/main/宫灯字体设计.png'),
  },
  {
    key: 'melon',
    name: '瓜籽灯',
    image: asset('/ui/make/main/瓜籽灯造型.png'),
    labelImage: asset('/ui/make/main/Group 9009.png'),
  },
]

const diyStages: DiyStage[] = [
  {
    key: 'design-before',
    title: '设计前',
    subtitle: '先完成彩灯草图设计。',
    group: '设计',
    background: asset('/ui/make/diy/design/背景图.png'),
    preview: asset('/ui/make/diy/design/设计图纸（绘画前）.png'),
    progress: 25,
  },
  {
    key: 'design-after',
    title: '设计后',
    subtitle: '设计稿完成，可以进入下一阶段。',
    group: '设计',
    background: asset('/ui/make/diy/design/背景图.png'),
    preview: asset('/ui/make/diy/design/设计图纸（绘画后）.png'),
    progress: 20,
  },
  {
    key: 'frame-before',
    title: '扎廊前',
    subtitle: '确认灯体轮廓与骨架结构。',
    group: '扎廊',
    background: asset('/ui/make/diy/frame/扎廊背景图.png'),
    preview: asset('/ui/make/diy/frame/扎廊（完成前）.png'),
    progress: 35,
  },
  {
    key: 'frame-after',
    title: '扎廊后',
    subtitle: '骨架已经扎好，整体结构成型。',
    group: '扎廊',
    background: asset('/ui/make/diy/frame/扎廊背景图.png'),
    preview: asset('/ui/make/diy/frame/扎廊（完成后前）.png'),
    progress: 45,
  },
  {
    key: 'cover-before-0',
    title: '扪衬前0',
    subtitle: '涂上浆糊，贴上灯纸。',
    group: '扪衬',
    background: asset('/ui/make/diy/cover-brush/扪衬背景图.png'),
    preview: asset('/ui/make/diy/frame/扎廊（完成后前）.png'),
    progress: 75,
  },
  {
    key: 'cover-pattern-before',
    title: '扪衬粘图案',
    subtitle: '选择图案来粘贴到灯面上。',
    group: '扪衬',
    background: asset('/ui/make/diy/cover-pattern/扪衬背景图.png'),
    preview: asset('/ui/make/diy/cover-pattern/制作（扪衬粘图案）.png'),
    progress: 75,
  },
  {
    key: 'cover-pattern-after',
    title: '扪衬完成',
    subtitle: '图案贴覆完成，可以进入装配。',
    group: '扪衬',
    background: asset('/ui/make/diy/cover-pattern/扪衬背景图.png'),
    preview: asset('/ui/make/diy/cover-pattern/制作（扪衬完成后）.png'),
    progress: 75,
  },
  {
    key: 'assemble-before',
    title: '装配前',
    subtitle: '开始装配挂饰与细节部件。',
    group: '装配',
    background: asset('/ui/make/diy/assemble/装配背景图.png'),
    preview: asset('/ui/make/diy/assemble/制作（装配完成前）.png'),
    progress: 85,
  },
  {
    key: 'assemble-after',
    title: '装配后',
    subtitle: '整体装配完成，彩灯基本成品。',
    group: '装配',
    background: asset('/ui/make/diy/assemble/装配背景图.png'),
    preview: asset('/ui/make/diy/assemble/制作（装配完成后）.png'),
    progress: 95,
  },
  {
    key: 'success',
    title: '制作成功',
    subtitle: '彩灯已经完成，可以继续保存与分享。',
    group: '完成',
    background: asset('/ui/make/diy/success/制作成功背景图.png'),
    preview: asset('/ui/make/diy/success/制作的最终彩灯.png'),
    progress: 100,
  },
]

const scienceStages: ScienceStage[] = [
  {
    key: 'design',
    title: '设计科普',
    background: asset('/ui/make/science/design/设计（科普）背景图.png'),
    illustration: asset('/ui/make/science/design/设计插画.png'),
    titleArt: asset('/ui/make/science/design/设计字体设计.png'),
    copy: asset('/ui/make/science/design/设计文字说明.png'),
    arcImage: asset('/ui/make/science/design/圆弧选择.png'),
    tabImages: {
      design: asset('/ui/make/science/design/设计选择按键.png'),
      frame: asset('/ui/make/science/design/扎廊选择按键.png'),
      cover: asset('/ui/make/science/design/扪衬选择按键.png'),
      assemble: asset('/ui/make/science/design/装配选择按键.png'),
    },
  },
  {
    key: 'frame',
    title: '扎廊科普',
    background: asset('/ui/make/science/frame/扎廊（科普）背景图.png'),
    illustration: asset('/ui/make/science/frame/扎廊插画.png'),
    titleArt: asset('/ui/make/science/frame/扎廊字体设计.png'),
    copy: asset('/ui/make/science/frame/扎廊文字说明.png'),
    arcImage: asset('/ui/make/science/frame/圆弧选择.png'),
    tabImages: {
      design: asset('/ui/make/science/frame/设计选择按键.png'),
      frame: asset('/ui/make/science/frame/扎廊选择按键.png'),
      cover: asset('/ui/make/science/frame/扪衬选择按键.png'),
      assemble: asset('/ui/make/science/frame/装配选择按键.png'),
    },
  },
  {
    key: 'cover',
    title: '扪衬科普',
    background: asset('/ui/make/science/cover/制作成功背景图.png'),
    illustration: asset('/ui/make/science/cover/扪衬插画.png'),
    titleArt: asset('/ui/make/science/cover/扪衬文字设计.png'),
    copy: asset('/ui/make/science/cover/扪衬文字说明.png'),
    arcImage: asset('/ui/make/science/cover/圆弧选择.png'),
    tabImages: {
      design: asset('/ui/make/science/cover/设计选择按键.png'),
      frame: asset('/ui/make/science/cover/扎廊选择按键.png'),
      cover: asset('/ui/make/science/cover/扪衬选择按键.png'),
      assemble: asset('/ui/make/science/cover/装配选择按键.png'),
    },
  },
  {
    key: 'assemble',
    title: '装配科普',
    background: asset('/ui/make/science/assemble/制作成功背景图.png'),
    illustration: asset('/ui/make/science/assemble/装配插画.png'),
    titleArt: asset('/ui/make/science/assemble/装配文字设计.png'),
    copy: asset('/ui/make/science/assemble/装配文字说明.png'),
    arcImage: asset('/ui/make/science/assemble/圆弧选择.png'),
    tabImages: {
      design: asset('/ui/make/science/assemble/设计选择按键.png'),
      frame: asset('/ui/make/science/assemble/扎廊选择按键.png'),
      cover: asset('/ui/make/science/assemble/扪衬选择按键.png'),
      assemble: asset('/ui/make/science/assemble/装配选择按键.png'),
    },
  },
]

const sceneCards: SceneCard[] = [
  {
    key: 'festival',
    title: '元宵灯市',
    image: assets.scene.festivalCard,
    description: '进入元宵灯会主场景',
  },
  {
    key: 'temple',
    title: '寺庙祈福',
    image: assets.scene.templeCard,
    description: '后续继续接入寺庙祈福互动',
  },
  {
    key: 'autumn',
    title: '秋色巡游',
    image: assets.scene.autumnCard,
    description: '后续继续接入秋色巡游互动',
  },
]

const communityActivities: ActivityCard[] = [
  {
    id: 1,
    image: asset('/ui/community/optimized/carousel-1.jpg'),
    title: '元宵彩灯匠人赛',
    subtitle: '专属匠人勋章，千元创作基金等奖项好礼等你来拿！',
    caption: '活动主推',
    author: '佛山彩灯社',
    likes: 328,
  },
  {
    id: 2,
    image: asset('/ui/community/optimized/carousel-2.jpg'),
    title: '鱼跃灯明，岁岁安康',
    subtitle: '以锦鲤、花灯与节庆意象为灵感，分享你的创作故事。',
    caption: '热门征集',
    author: '岭南灯会',
    likes: 216,
  },
  {
    id: 3,
    image: asset('/ui/community/optimized/carousel-3.jpg'),
    title: '灯映佛山，彩绽千年',
    subtitle: '用镜头记录灯会之夜，把佛山的年味留在社区里。',
    caption: '精选专题',
    author: '非遗行走',
    likes: 189,
  },
]

const communityTopics = [
  '#我的第一盏彩灯#',
  '#非遗马灯设计大赛#',
  '#佛山彩灯传统纹样#',
  '#岭南彩灯VS其他彩灯#',
  '#晒晒我的彩灯作品#',
  '#彩灯里的岭南民俗#',
]

const communityWorks: CommunityWorkCard[] = [
  {
    id: 1,
    image: assets.community.waterfall1,
    title: '锦鲤祈福灯',
    caption: '一灯一纹，一意一韵。',
  },
  {
    id: 2,
    image: assets.community.waterfall2,
    title: '花窗映月灯',
    caption: '一灯藏雅趣，光影见东方。',
  },
  {
    id: 3,
    image: assets.community.waterfall3,
    title: '福狮巡游灯',
    caption: '竹影入画，灯色成诗。',
  },
  {
    id: 4,
    image: assets.community.waterfall4,
    title: '瑞彩堂灯景',
    caption: '什为光影，恰成方圆。',
  },
]

const activeCalendarContent = computed(() => {
  return (
    calendarContentMap[selectedDate.value as 17 | 18] ?? {
      image: assets.calendar.detail18,
    }
  )
})
const daysInSelectedMonth = computed(() => getDaysInMonth(selectedYear.value, selectedMonth.value))
const calendarDays = computed(() => Array.from({ length: daysInSelectedMonth.value }, (_, index) => index + 1))
const calendarTitleText = computed(() => `${selectedYear.value}年${selectedMonth.value}月${selectedDate.value}日`)
const calendarCells = computed(() => {
  const filledCells = [...Array.from({ length: calendarLeadingEmptyCells }, () => null), ...calendarDays.value]
  const trailingEmptyCells = Math.max(calendarGridSlots - filledCells.length, 0)

  return [...filledCells, ...Array.from({ length: trailingEmptyCells }, () => null)]
})
const calendarYearOptions = computed(() => Array.from({ length: 7 }, (_, index) => 2023 + index))
const calendarMonthOptions = computed(() => Array.from({ length: 12 }, (_, index) => index + 1))
const calendarDayOptions = computed(() => Array.from({ length: daysInSelectedMonth.value }, (_, index) => index + 1))

const activeLantern = computed(() => lanternOptions[makeLanternIndex.value])
const activeDiyStage = computed(() => diyStages[diyStageIndex.value])
const activeScienceStage = computed(() => scienceStages[scienceStageIndex.value])
const isDesignDiyStage = computed(() => activeDiyStage.value.key === 'design-before')
const isFrameBeforeDiyStage = computed(() => activeDiyStage.value.key === 'frame-before')
const isFrameSuccessDiyStage = computed(() => activeDiyStage.value.key === 'frame-after')
const isCoverInteractiveDiyStage = computed(() => activeDiyStage.value.key === 'cover-before-0')
const isCoverPatternDiyStage = computed(() => activeDiyStage.value.key === 'cover-pattern-before')
const isCoverPatternSuccessDiyStage = computed(() => activeDiyStage.value.key === 'cover-pattern-after')
const isAssembleInteractiveDiyStage = computed(() => activeDiyStage.value.key === 'assemble-before')
const isAssembleSuccessDiyStage = computed(() => activeDiyStage.value.key === 'assemble-after')
const isDiySuccessStage = computed(() => activeDiyStage.value.key === 'success')
const scienceUsesTopCopy = computed(
  () => activeScienceStage.value.key === 'cover' || activeScienceStage.value.key === 'assemble',
)
const designCanvasCursorStyle = computed(() =>
  designBrushActive.value
    ? {
        cursor: 'none',
      }
    : {},
)
const coverCanvasCursorStyle = computed(() =>
  coverTool.value
    ? {
        cursor: 'none',
      }
    : {},
)
const coverActiveTargetImage = computed(() =>
  coverPhase.value === 'glue' ? assets.process.cover.glueFigure : assets.process.cover.paperFigure,
)
const coverCursorImage = computed(() => {
  if (coverTool.value === 'glue') {
    return assets.process.cover.glueCursor
  }

  if (coverTool.value === 'paper') {
    return assets.process.cover.paperCursor
  }

  return ''
})
const coverPatternCursorImage = computed(() => {
  if (coverPatternSelectedPiece.value === 'pattern1') {
    return assets.process.coverPattern.pattern1Cursor
  }

  if (coverPatternSelectedPiece.value === 'pattern2') {
    return assets.process.coverPattern.pattern2Cursor
  }

  if (coverPatternSelectedPiece.value === 'pattern3') {
    return assets.process.coverPattern.pattern3Cursor
  }

  if (coverPatternSelectedPiece.value === 'pattern4') {
    return assets.process.coverPattern.pattern4Cursor
  }

  return ''
})
const assembleCursorImage = computed(() => {
  if (assembleSelectedPiece.value === 'piece1') {
    return assets.process.assemble.piece1Cursor
  }

  if (assembleSelectedPiece.value === 'piece2') {
    return assets.process.assemble.piece2Cursor
  }

  if (assembleSelectedPiece.value === 'piece3') {
    return assets.process.assemble.piece3Cursor
  }

  if (assembleSelectedPiece.value === 'piece4') {
    return assets.process.assemble.piece4Cursor
  }

  return ''
})
let designBeforeImagePromise: Promise<HTMLImageElement> | null = null
let designRevealCells = new Set<number>()
let designLastPoint: { x: number; y: number } | null = null
let designAutoAdvanceTimer: number | null = null
let designCanvasRenderToken = 0
let coverBaseImagePromise: Promise<HTMLImageElement> | null = null
let coverGlueImagePromise: Promise<HTMLImageElement> | null = null
let coverPaperImagePromise: Promise<HTMLImageElement> | null = null
let coverRevealCells = new Set<number>()
let coverActiveRevealCellIds = new Set<number>()
let coverLastPoint: { x: number; y: number } | null = null
let coverAutoAdvanceTimer: number | null = null
let coverCanvasRenderToken = 0
let coverPatternCompleteTimer: number | null = null
let frameSuccessTimer: number | null = null
let frameAutoAdvanceTimer: number | null = null

const framePieceDefinitions = [
  {
    key: 'outline1' as FramePieceKey,
    label: '轮廓1',
    buttonImage: assets.process.frame.outline1Button,
    pieceImage: assets.process.frame.outline1,
    targetStyle: {
      width: '45%',
      left: '27.4%',
      top: '34.6%',
      zIndex: 2,
    },
  },
  {
    key: 'outline2' as FramePieceKey,
    label: '轮廓2',
    buttonImage: assets.process.frame.outline2Button,
    pieceImage: assets.process.frame.outline2,
    targetStyle: {
      width: '39%',
      left: '30.7%',
      top: '60.8%',
      zIndex: 1,
    },
  },
  {
    key: 'outline3' as FramePieceKey,
    label: '轮廓3',
    buttonImage: assets.process.frame.outline3Button,
    pieceImage: assets.process.frame.outline3,
    targetStyle: {
      width: '46%',
      left: '27.1%',
      top: '6.2%',
      zIndex: 3,
    },
  },
]

const coverPatternPieceDefinitions = [
  {
    key: 'pattern1' as PatternPieceKey,
    label: '图案1',
    buttonImage: assets.process.coverPattern.pattern1Button,
  },
  {
    key: 'pattern2' as PatternPieceKey,
    label: '图案2',
    buttonImage: assets.process.coverPattern.pattern2Button,
  },
  {
    key: 'pattern3' as PatternPieceKey,
    label: '图案3',
    buttonImage: assets.process.coverPattern.pattern3Button,
  },
  {
    key: 'pattern4' as PatternPieceKey,
    label: '图案4',
    buttonImage: assets.process.coverPattern.pattern4Button,
  },
]

const coverPatternCompleted = computed(() => coverPatternSidesPlaced.left && coverPatternSidesPlaced.right)
const assemblePieceDefinitions = [
  {
    key: 'piece1' as AssemblePieceKey,
    label: '图案1',
    buttonImage: assets.process.assemble.piece1Button,
  },
  {
    key: 'piece2' as AssemblePieceKey,
    label: '图案2',
    buttonImage: assets.process.assemble.piece2Button,
  },
  {
    key: 'piece3' as AssemblePieceKey,
    label: '图案3',
    buttonImage: assets.process.assemble.piece3Button,
  },
  {
    key: 'piece4' as AssemblePieceKey,
    label: '图案4',
    buttonImage: assets.process.assemble.piece4Button,
  },
]
const assembleDraggingPieceDefinition = computed(
  () => assemblePieceDefinitions.find((piece) => piece.key === assembleDraggingPiece.value) ?? null,
)
const assemblePieceAvailability = computed(() => ({
  piece1: !(assemblePlacedTargets.topLeft && assemblePlacedTargets.topRight),
  piece2: !assemblePlacedTargets.bottomLeft,
  piece3: !assemblePlacedTargets.bottomCenter,
  piece4: true,
}))
const assembleCompleted = computed(
  () =>
    assemblePlacedTargets.topLeft &&
    assemblePlacedTargets.topRight &&
    assemblePlacedTargets.bottomLeft &&
    assemblePlacedTargets.bottomCenter,
)

const frameDraggingPieceDefinition = computed(
  () => framePieceDefinitions.find((piece) => piece.key === frameDraggingPiece.value) ?? null,
)
const frameAllPiecesPlaced = computed(() => framePieceDefinitions.every((piece) => framePiecePlaced[piece.key]))

function getOnboardingArtboardStyle(slideKey: OnboardingSlide['key']) {
  const baseWidth = 1125
  const baseHeight = 2436
  const viewportWidth = onboardingViewportWidth.value || baseWidth
  const viewportHeight = onboardingViewportHeight.value || baseHeight
  const scale = Math.max(viewportWidth / baseWidth, viewportHeight / baseHeight)

  return {
    width: `${baseWidth}px`,
    height: `${baseHeight}px`,
    transform: `translate(-50%, -50%) scale(${scale + 0.006})`,
  }
}
const scienceTabButtons = computed(() =>
  scienceStages.map((stage) => ({
    key: stage.key,
    title: stage.title,
    image: activeScienceStage.value.tabImages[stage.key],
  })),
)
const homeFullpageStyle = computed(() => {
  const offset = homeTouchDragY.value

  if (homePanelIndex.value === 0) {
    return {
      transform: `translateY(${offset}px)`,
    }
  }

  return {
    transform: `translateY(calc(-100% + ${offset}px))`,
  }
})
const activeCommunityActivity = computed(() => communityActivities[communitySlideIndex.value] ?? communityActivities[0])
const communitySearchActive = computed(
  () => communitySearchFocused.value || communitySearchQuery.value.trim().length > 0,
)
const communitySearchSuggestions = computed(() => {
  const keyword = normalizeCommunityKeyword(communitySearchQuery.value)

  if (!keyword) {
    return []
  }

  return communityTopics.filter((topic) => normalizeCommunityKeyword(topic).includes(keyword))
})

const activeNav = computed(() => {
  if (currentPage.value === 'make' || currentPage.value === 'diy' || currentPage.value === 'science') {
    return 'make'
  }

  if (currentPage.value === 'scene' || currentPage.value === 'sceneFestival') {
    return 'scene'
  }

  if (
    currentPage.value === 'community' ||
    currentPage.value === 'communityPlaza' ||
    currentPage.value === 'communityDetail'
  ) {
    return 'community'
  }

  if (
    currentPage.value === 'mine' ||
    currentPage.value === 'honorWall' ||
    currentPage.value === 'favorites'
  ) {
    return 'mine'
  }

  return 'home'
})

const bottomNavStyle = computed(() => ({
  backgroundImage: `url('${assets.nav.background}')`,
}))

function getBottomNavIcon(item: BottomNavItem) {
  return activeNav.value === item.key ? item.activeIcon : item.icon
}

let communityCarouselTimer: number | null = null
let calendarYearSnapTimer: number | null = null
let calendarMonthSnapTimer: number | null = null
let calendarDaySnapTimer: number | null = null
let homeModelFocusTimer: number | null = null
let homeModelInlinePointerId: number | null = null
let homeModelInlineStartX = 0
let homeModelInlineStartY = 0
let homeModelInlineDragged = false
const calendarWheelDragState = ref<{
  key: CalendarWheel
  pointerId: number
  startY: number
  startScrollTop: number
} | null>(null)

function startCommunityCarousel() {
  stopCommunityCarousel()
  if (!COMMUNITY_CAROUSEL_AUTOPLAY) {
    return
  }
  communityCarouselTimer = window.setInterval(() => {
    communitySlideIndex.value = (communitySlideIndex.value + 1) % communityActivities.length
  }, 3200)
}

function stopCommunityCarousel() {
  if (communityCarouselTimer !== null) {
    window.clearInterval(communityCarouselTimer)
    communityCarouselTimer = null
  }
}

function clearHomeModelFocusTimer() {
  if (homeModelFocusTimer !== null) {
    window.clearTimeout(homeModelFocusTimer)
    homeModelFocusTimer = null
  }
}

function resetHomeModelInlineGesture() {
  homeModelInlinePointerId = null
  homeModelInlineStartX = 0
  homeModelInlineStartY = 0
  homeModelInlineDragged = false
}

function resetHomeModelPreviewState() {
  clearHomeModelFocusTimer()
  resetHomeModelInlineGesture()
  homeModelOpening.value = false
  homeModelOpen.value = false
}

function resetOnboardingGesture(pointerId?: number) {
  if (pointerId !== undefined && onboardingViewportRef.value?.hasPointerCapture?.(pointerId)) {
    onboardingViewportRef.value.releasePointerCapture(pointerId)
  }

  onboardingPointerId.value = null
  onboardingDragOffsetX.value = 0
  onboardingStartTime.value = 0
  onboardingDragging.value = false
}

function syncOnboardingViewportWidth() {
  onboardingViewportWidth.value = onboardingViewportRef.value?.clientWidth ?? 0
  onboardingViewportHeight.value = onboardingViewportRef.value?.clientHeight ?? 0
}

function getOnboardingSlideStyle(index: number) {
  const viewportWidth = onboardingViewportWidth.value || 1
  const relativeIndex = index - onboardingSlideIndex.value
  const translateX = relativeIndex * viewportWidth + onboardingDragOffsetX.value

  return {
    transform: `translate3d(${translateX}px, 0, 0)`,
    transition: onboardingDragging.value ? 'none' : 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)',
    zIndex: `${10 - Math.min(Math.abs(relativeIndex), 9)}`,
    opacity: Math.abs(relativeIndex) > 1 && !onboardingDragging.value ? '0' : '1',
  }
}

function setOnboardingSlide(index: number) {
  onboardingSlideIndex.value = clamp(index, 0, onboardingSlides.length - 1)
}

function openLoginWelcomeFromOnboarding() {
  resetOnboardingGesture()
  onboardingSlideIndex.value = 0
  goToPage('loginWelcome')
}

function stepOnboarding(step: number) {
  const nextIndex = onboardingSlideIndex.value + step

  if (nextIndex < 0) {
    setOnboardingSlide(0)
    return
  }

  if (nextIndex >= onboardingSlides.length) {
    openLoginWelcomeFromOnboarding()
    return
  }

  setOnboardingSlide(nextIndex)
}

function onOnboardingPointerDown(event: PointerEvent) {
  const viewport = onboardingViewportRef.value

  if (!viewport) {
    return
  }

  syncOnboardingViewportWidth()
  onboardingPointerId.value = event.pointerId
  onboardingStartX.value = event.clientX
  onboardingStartTime.value = performance.now()
  onboardingDragOffsetX.value = 0
  onboardingDragging.value = true

  viewport.setPointerCapture?.(event.pointerId)
}

function onOnboardingPointerMove(event: PointerEvent) {
  if (!onboardingDragging.value || onboardingPointerId.value !== event.pointerId) {
    return
  }

  const rawDelta = event.clientX - onboardingStartX.value
  const isPullingPastFirst = onboardingSlideIndex.value === 0 && rawDelta > 0
  const isPullingPastLast = onboardingSlideIndex.value === onboardingSlides.length - 1 && rawDelta < 0

  onboardingDragOffsetX.value = isPullingPastFirst || isPullingPastLast ? rawDelta * 0.38 : rawDelta
}

function finishOnboardingSwipe(pointerId?: number) {
  const viewport = onboardingViewportRef.value
  const swipeDistance = onboardingDragOffsetX.value
  const elapsed = Math.max(performance.now() - onboardingStartTime.value, 1)
  const swipeVelocity = swipeDistance / elapsed

  if (pointerId !== undefined && viewport?.hasPointerCapture?.(pointerId)) {
    viewport.releasePointerCapture(pointerId)
  }

  onboardingPointerId.value = null

  if (!onboardingDragging.value) {
    onboardingDragOffsetX.value = 0
    return
  }

  onboardingDragging.value = false
  onboardingDragOffsetX.value = 0

  const threshold = viewport ? clamp(viewport.clientWidth * 0.12, 42, 88) : 56
  const flickThreshold = 0.42

  if (swipeDistance <= -threshold || swipeVelocity <= -flickThreshold) {
    stepOnboarding(1)
    return
  }

  if (swipeDistance >= threshold || swipeVelocity >= flickThreshold) {
    stepOnboarding(-1)
  }
}

onMounted(() => {
  currentPage.value = hasSavedLogin() ? 'home' : 'onboarding'
  void nextTick(syncOnboardingViewportWidth)
  window.addEventListener('resize', syncOnboardingViewportWidth)
  window.addEventListener('pointerdown', resumeBackgroundAudioFromGesture)
  window.addEventListener('keydown', resumeBackgroundAudioFromGesture)
  void syncBackgroundAudio()
})

onBeforeUnmount(() => {
  stopCommunityCarousel()
  window.removeEventListener('resize', syncOnboardingViewportWidth)
  window.removeEventListener('pointerdown', resumeBackgroundAudioFromGesture)
  window.removeEventListener('keydown', resumeBackgroundAudioFromGesture)
  backgroundAudio?.pause()
  backgroundAudio = null

  if (calendarYearSnapTimer !== null) {
    window.clearTimeout(calendarYearSnapTimer)
  }

  if (calendarMonthSnapTimer !== null) {
    window.clearTimeout(calendarMonthSnapTimer)
  }

  if (calendarDaySnapTimer !== null) {
    window.clearTimeout(calendarDaySnapTimer)
  }

  clearHomeModelFocusTimer()
  clearDesignAutoAdvanceTimer()
  clearCoverAutoAdvanceTimer()
  clearCoverPatternCompleteTimer()
  resetCoverPatternPointerState()
  resetFrameDragState()
  clearFrameSuccessTimer()
  clearFrameAutoAdvanceTimer()
  resetAssembleDragState()
  resetAssemblePointerState()
})

watch(currentPage, (page) => {
  if (page === 'onboarding') {
    void nextTick(syncOnboardingViewportWidth)
  }

  if (page !== 'sceneFestival') {
    scenePanPercent.value = 0
  }

  const audioKey = getBackgroundAudioKey(page)

  if (audioKey !== null) {
    backgroundMusicPaused[audioKey] = false
  }

  void syncBackgroundAudio()
})

watch([currentPage, diyStageIndex], ([page, stageIndex]) => {
  if (page === 'diy' && stageIndex === 0) {
    void nextTick(resetDesignCanvas)
    return
  }

  finishDesignStroke(designPointerId.value ?? undefined)
  resetDesignInteractionState()
})

watch([currentPage, diyStageIndex], ([page, stageIndex]) => {
  if (page === 'diy' && stageIndex === 4) {
    void nextTick(resetCoverCanvas)
    return
  }

  finishCoverStroke(coverPointerId.value ?? undefined)
  resetCoverInteractionState()
})

watch([currentPage, diyStageIndex], ([page, stageIndex], [previousPage, previousStage]) => {
  const enteringCoverPattern = page === 'diy' && stageIndex === 5 && (previousPage !== 'diy' || previousStage !== 5)

  if (enteringCoverPattern) {
    resetCoverPatternStage()
  }

  if (!(page === 'diy' && stageIndex === 5)) {
    resetCoverPatternDragState()
    resetCoverPatternPointerState()
    clearCoverPatternCompleteTimer()
  }
})

watch([currentPage, diyStageIndex], ([page, stageIndex], [previousPage, previousStage]) => {
  const enteringFrameBefore = page === 'diy' && stageIndex === 2 && (previousPage !== 'diy' || previousStage !== 2)

  if (enteringFrameBefore) {
    resetFrameStage()
  }

  if (!(page === 'diy' && stageIndex === 2)) {
    resetFrameDragState()
    clearFrameSuccessTimer()
  }

  if (page === 'diy' && stageIndex === 3 && frameSolvedTransition.value) {
    clearFrameAutoAdvanceTimer()
    frameAutoAdvanceTimer = window.setTimeout(() => {
      if (currentPage.value === 'diy' && diyStageIndex.value === 3) {
        goToFrameNextStep()
      }
    }, 1000)
    return
  }

  clearFrameAutoAdvanceTimer()

  if (page !== 'diy' || (stageIndex !== 2 && stageIndex !== 3)) {
    frameSolvedTransition.value = false
  }
})

watch([currentPage, diyStageIndex], ([page, stageIndex], [previousPage, previousStage]) => {
  const enteringAssembleStage =
    page === 'diy' &&
    stageIndex === 7 &&
    (previousPage !== 'diy' || (previousStage !== 7 && previousStage !== 8))

  if (enteringAssembleStage) {
    resetAssembleStage()
  }

  if (!(page === 'diy' && (stageIndex === 7 || stageIndex === 8))) {
    resetAssemblePointerState()
    resetAssembleDragState()
  }
})

watch([selectedYear, selectedMonth], () => {
  if (selectedDate.value > daysInSelectedMonth.value) {
    selectedDate.value = daysInSelectedMonth.value
  }

  if (calendarPickerOpen.value) {
    void syncAllCalendarWheels()
  }
})

function goToPage(page: Page) {
  if (page !== 'home') {
    resetHomeModelPreviewState()
  }

  if (page !== 'onboarding') {
    resetOnboardingGesture()
  }

  if (page === 'home') {
    homeModelOpening.value = false
    homePanelIndex.value = 0
    homeTouchDragY.value = 0
    homeTouching.value = false
  }

  if (page !== 'sceneFestival') {
    scenePopupOpen.value = false
  }

  if (page !== 'honorWall') {
    honorPopupOpen.value = false
  }

  if (page !== 'calendar') {
    calendarPickerOpen.value = false
  }

  if (page === 'community') {
    startCommunityCarousel()
  } else {
    stopCommunityCarousel()
  }

  currentPage.value = page
}

function hasSavedLogin() {
  try {
    return window.localStorage.getItem(LOGIN_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function persistLoginState(isLoggedIn: boolean) {
  try {
    if (isLoggedIn) {
      window.localStorage.setItem(LOGIN_STORAGE_KEY, '1')
    } else {
      window.localStorage.removeItem(LOGIN_STORAGE_KEY)
    }
  } catch {
    // Ignore storage failures and keep in-memory navigation usable.
  }
}

function openPhoneLogin() {
  goToPage('loginPhone')
}

function submitLogin() {
  persistLoginState(true)
  goToPage('home')
}

function handleAuthPlaceholder() {
  return
}

function showNotice(message: string) {
  notice.value = message
  window.setTimeout(() => {
    if (notice.value === message) {
      notice.value = ''
    }
  }, 2200)
}

function openTopAction(action: 'calendar' | 'history' | 'category') {
  if (action === 'calendar') {
    goToPage('calendar')
    return
  }

  if (action === 'history') {
    goToPage('history')
    return
  }

  if (action === 'category') {
    goToPage('category')
    return
  }
}

function openKindPage(kindKey: string) {
  if (kindKey === 'palace') {
    goToPage('history')
    return
  }

  showNotice('当前先接通宫灯的发展史页面，其他种类后续继续补。')
}

function getCalendarDayStyle(day: number | null) {
  if (!day) {
    return undefined
  }

  if (isDateSigned(day)) {
    return {
      '--calendar-day-bg-image': `url('${assets.calendar.daySigned}')`,
      '--calendar-day-text': '#6f5018',
    }
  }

  return {
    '--calendar-day-bg-image': `url('${assets.calendar.dayPending}')`,
      '--calendar-day-text': '#24150c',
  }
}

function getCalendarWheelRef(key: CalendarWheel) {
  if (key === 'year') {
    return calendarYearWheelRef.value
  }

  if (key === 'month') {
    return calendarMonthWheelRef.value
  }

  return calendarDayWheelRef.value
}

function getCalendarWheelOptions(key: CalendarWheel) {
  if (key === 'year') {
    return calendarYearOptions.value
  }

  if (key === 'month') {
    return calendarMonthOptions.value
  }

  return calendarDayOptions.value
}

function getCalendarWheelValue(key: CalendarWheel) {
  if (key === 'year') {
    return selectedYear.value
  }

  if (key === 'month') {
    return selectedMonth.value
  }

  return selectedDate.value
}

function setCalendarWheelValue(key: CalendarWheel, value: number) {
  if (key === 'year') {
    selectedYear.value = value
    return
  }

  if (key === 'month') {
    selectedMonth.value = value
    return
  }

  selectedDate.value = clamp(value, 1, daysInSelectedMonth.value)
}

function getCalendarWheelSnapTimer(key: CalendarWheel) {
  if (key === 'year') {
    return calendarYearSnapTimer
  }

  if (key === 'month') {
    return calendarMonthSnapTimer
  }

  return calendarDaySnapTimer
}

function setCalendarWheelSnapTimer(key: CalendarWheel, timer: number | null) {
  if (key === 'year') {
    calendarYearSnapTimer = timer
    return
  }

  if (key === 'month') {
    calendarMonthSnapTimer = timer
    return
  }

  calendarDaySnapTimer = timer
}

function scrollCalendarWheelToValue(key: CalendarWheel, behavior: ScrollBehavior = 'smooth') {
  const wheel = getCalendarWheelRef(key)
  const options = getCalendarWheelOptions(key)
  const index = options.indexOf(getCalendarWheelValue(key))

  if (!wheel || index < 0) {
    return
  }

  wheel.scrollTo({
    top: index * CALENDAR_PICKER_ITEM_HEIGHT,
    behavior,
  })
}

function syncCalendarWheelFromScroll(key: CalendarWheel, wheel: HTMLElement) {
  const options = getCalendarWheelOptions(key)
  const index = clamp(Math.round(wheel.scrollTop / CALENDAR_PICKER_ITEM_HEIGHT), 0, options.length - 1)
  const nextValue = options[index]

  if (nextValue !== undefined) {
    setCalendarWheelValue(key, nextValue)
  }
}

function scheduleCalendarWheelSnap(key: CalendarWheel) {
  const currentTimer = getCalendarWheelSnapTimer(key)
  if (currentTimer !== null) {
    window.clearTimeout(currentTimer)
  }

  const timer = window.setTimeout(() => {
    scrollCalendarWheelToValue(key)
    setCalendarWheelSnapTimer(key, null)
  }, 120)

  setCalendarWheelSnapTimer(key, timer)
}

async function syncAllCalendarWheels(behavior: ScrollBehavior = 'auto') {
  await nextTick()
  scrollCalendarWheelToValue('year', behavior)
  scrollCalendarWheelToValue('month', behavior)
  scrollCalendarWheelToValue('day', behavior)
}

function openCalendarPicker() {
  calendarPickerOpen.value = true
  void syncAllCalendarWheels()
}

function closeCalendarPicker() {
  calendarPickerOpen.value = false
}

function selectCalendarYear(year: number) {
  selectedYear.value = year
  void syncAllCalendarWheels()
}

function selectCalendarMonth(month: number) {
  selectedMonth.value = month
  void syncAllCalendarWheels()
}

function selectCalendarDay(day: number) {
  selectedDate.value = clamp(day, 1, daysInSelectedMonth.value)
  void syncAllCalendarWheels()
}

function onCalendarWheelScroll(key: CalendarWheel, event: Event) {
  const wheel = event.currentTarget as HTMLElement
  syncCalendarWheelFromScroll(key, wheel)
  scheduleCalendarWheelSnap(key)
}

function onCalendarWheelPointerDown(key: CalendarWheel, event: PointerEvent) {
  const wheel = event.currentTarget as HTMLElement
  calendarWheelDragState.value = {
    key,
    pointerId: event.pointerId,
    startY: event.clientY,
    startScrollTop: wheel.scrollTop,
  }
  wheel.setPointerCapture(event.pointerId)
}

function onCalendarWheelPointerMove(key: CalendarWheel, event: PointerEvent) {
  if (
    !calendarWheelDragState.value ||
    calendarWheelDragState.value.key !== key ||
    calendarWheelDragState.value.pointerId !== event.pointerId
  ) {
    return
  }

  const wheel = event.currentTarget as HTMLElement
  wheel.scrollTop = calendarWheelDragState.value.startScrollTop - (event.clientY - calendarWheelDragState.value.startY)
}

function onCalendarWheelPointerUp(key: CalendarWheel, event: PointerEvent) {
  if (
    !calendarWheelDragState.value ||
    calendarWheelDragState.value.key !== key ||
    calendarWheelDragState.value.pointerId !== event.pointerId
  ) {
    return
  }

  const wheel = event.currentTarget as HTMLElement
  if (wheel.hasPointerCapture(event.pointerId)) {
    wheel.releasePointerCapture(event.pointerId)
  }

  calendarWheelDragState.value = null
  syncCalendarWheelFromScroll(key, wheel)
  scrollCalendarWheelToValue(key)
}

function signAndSelectDate(day: number) {
  selectedDate.value = day
  signedDates.value = new Set([...signedDates.value, day])
}

function isDateSigned(day: number) {
  return signedDates.value.has(day)
}

function toggleFavorite(kindKey: string) {
  const next = new Set(favoriteKinds.value)
  if (next.has(kindKey)) {
    next.delete(kindKey)
  } else {
    next.add(kindKey)
  }
  favoriteKinds.value = next
}

function isCommunityWorkFavorited(workId: number) {
  return favoriteKinds.value.has(`community-work-${workId}`)
}

function toggleCommunityWorkFavorite(workId: number) {
  const key = `community-work-${workId}`
  const next = new Set(favoriteKinds.value)
  if (next.has(key)) {
    next.delete(key)
  } else {
    next.add(key)
  }
  favoriteKinds.value = next
}

function changeLantern(step: number) {
  makeLanternIndex.value =
    (makeLanternIndex.value + step + lanternOptions.length) % lanternOptions.length
}

function openHomeModelPreview() {
  if (homeModelOpen.value || homeModelOpening.value) {
    return
  }

  homeTouchDragY.value = 0
  homeTouching.value = false
  homePanelIndex.value = 0
  homeModelOpening.value = true
  clearHomeModelFocusTimer()
  homeModelFocusTimer = window.setTimeout(() => {
    homeModelOpen.value = true
    homeModelOpening.value = false
    homeModelFocusTimer = null
  }, HOME_MODEL_FOCUS_DURATION)
}

function closeHomeModelPreview() {
  resetHomeModelPreviewState()
}

function snapHomeToPanel(index: 0 | 1) {
  homePanelIndex.value = index
  homeTouchDragY.value = 0
  homeTouching.value = false
}

function snapHomeToDetail() {
  snapHomeToPanel(1)
}

function snapHomeToHero() {
  snapHomeToPanel(0)
}

function startHomeDrag(startY: number) {
  homeTouchStartY.value = startY
  homeTouchDragY.value = 0
  homeTouching.value = true
}

function updateHomeDrag(rawDelta: number) {
  const isBlockedAtEdge =
    (homePanelIndex.value === 0 && rawDelta > 0) || (homePanelIndex.value === 1 && rawDelta < 0)

  homeTouchDragY.value = isBlockedAtEdge ? rawDelta * 0.24 : rawDelta
}

function isHomeModelInlineTarget(target: EventTarget | null) {
  return target instanceof HTMLElement && target.closest('.home-model--inline') !== null
}

function onHomeTouchStart(event: TouchEvent) {
  if (homeModelOpen.value || isHomeModelInlineTarget(event.target)) {
    return
  }

  startHomeDrag(event.touches[0]?.clientY ?? 0)
}

function onHomeTouchMove(event: TouchEvent) {
  if (!homeTouching.value || homeModelOpen.value || isHomeModelInlineTarget(event.target)) {
    return
  }

  const currentY = event.touches[0]?.clientY ?? homeTouchStartY.value
  updateHomeDrag(currentY - homeTouchStartY.value)
  event.preventDefault()
}

function finishHomeDrag() {
  if (!homeTouching.value) {
    return
  }

  const threshold = 64
  const delta = homeTouchDragY.value

  if (delta <= -threshold && homePanelIndex.value === 0) {
    snapHomeToPanel(1)
    return
  }

  if (delta >= threshold && homePanelIndex.value === 1) {
    snapHomeToPanel(0)
    return
  }

  homeTouchDragY.value = 0
  homeTouching.value = false
}

function onHomeTouchEnd() {
  finishHomeDrag()
}

function updateHomeModelInlineGesture(clientX: number, clientY: number) {
  if (homeModelInlinePointerId === null) {
    return
  }

  const distance = Math.hypot(clientX - homeModelInlineStartX, clientY - homeModelInlineStartY)

  if (distance > HOME_MODEL_TAP_THRESHOLD) {
    homeModelInlineDragged = true
  }
}

function onHomeModelInlinePointerDown(event: PointerEvent) {
  homeModelInlinePointerId = event.pointerId
  homeModelInlineStartX = event.clientX
  homeModelInlineStartY = event.clientY
  homeModelInlineDragged = false
}

function onHomeModelInlinePointerMove(event: PointerEvent) {
  if (homeModelInlinePointerId !== event.pointerId) {
    return
  }

  updateHomeModelInlineGesture(event.clientX, event.clientY)
}

function onHomeModelInlinePointerUp(event: PointerEvent) {
  if (homeModelInlinePointerId !== event.pointerId) {
    return
  }

  updateHomeModelInlineGesture(event.clientX, event.clientY)
  homeModelInlinePointerId = null
}

function onHomeModelInlinePointerCancel() {
  resetHomeModelInlineGesture()
}

function onHomeModelInlineClick() {
  if (homeModelInlineDragged) {
    homeModelInlineDragged = false
    return
  }

  openHomeModelPreview()
}

function onHomeHintPointerDown(event: PointerEvent) {
  if (
    event.pointerType !== 'mouse' ||
    event.button !== 0 ||
    homeModelOpen.value ||
    homePanelIndex.value !== 0
  ) {
    return
  }

  const hint = event.currentTarget as HTMLElement
  homeHintPointerId.value = event.pointerId
  hint.setPointerCapture?.(event.pointerId)
  startHomeDrag(event.clientY)
}

function onHomeHintPointerMove(event: PointerEvent) {
  if (
    event.pointerType !== 'mouse' ||
    homeHintPointerId.value !== event.pointerId ||
    !homeTouching.value
  ) {
    return
  }

  updateHomeDrag(-Math.abs(event.clientY - homeTouchStartY.value))
  event.preventDefault()
}

function onHomeHintPointerUp(event: PointerEvent) {
  if (homeHintPointerId.value !== event.pointerId) {
    return
  }

  const hint = event.currentTarget as HTMLElement
  if (hint.hasPointerCapture?.(event.pointerId)) {
    hint.releasePointerCapture(event.pointerId)
  }

  homeHintPointerId.value = null
  finishHomeDrag()
}

function startMake() {
  diyStageIndex.value = 0
  goToPage('diy')
}

function openScienceStage(index = 0) {
  scienceStageIndex.value = index
  goToPage('science')
}

function getNextDiyStageIndex(index = diyStageIndex.value) {
  if (index === 0) {
    return 2
  }

  return (index + 1) % diyStages.length
}

function stepDiy(step: number) {
  if (step === 1) {
    advanceDiyStage(getNextDiyStageIndex(), 'step')
    return
  }

  diyStageIndex.value = (diyStageIndex.value + step + diyStages.length) % diyStages.length
}

function jumpDiy(index: number) {
  diyStageIndex.value = index
}

function clearFrameSuccessTimer() {
  if (frameSuccessTimer !== null) {
    window.clearTimeout(frameSuccessTimer)
    frameSuccessTimer = null
  }
}

function clearFrameAutoAdvanceTimer() {
  if (frameAutoAdvanceTimer !== null) {
    window.clearTimeout(frameAutoAdvanceTimer)
    frameAutoAdvanceTimer = null
  }
}

function removeFrameDragListeners() {
  window.removeEventListener('pointermove', onFramePiecePointerMove)
  window.removeEventListener('pointerup', onFramePiecePointerUp)
  window.removeEventListener('pointercancel', onFramePiecePointerUp)
}

function resetFrameDragState() {
  removeFrameDragListeners()
  frameDraggingPiece.value = null
  frameDragPointerId.value = null
  frameDragX.value = 0
  frameDragY.value = 0
  frameDragOffsetX.value = 0
  frameDragOffsetY.value = 0
  frameDragWidth.value = 0
  frameDragHeight.value = 0
}

function resetFrameStage() {
  clearFrameSuccessTimer()
  clearFrameAutoAdvanceTimer()
  resetFrameDragState()
  frameSolvedTransition.value = false
  framePiecePlaced.outline1 = false
  framePiecePlaced.outline2 = false
  framePiecePlaced.outline3 = false
}

function openFrameSuccessStage() {
  frameSolvedTransition.value = false
  clearFrameSuccessTimer()
  clearFrameAutoAdvanceTimer()
  advanceDiyStage(3, 'step')
}

function goToFramePreviousStage() {
  frameSolvedTransition.value = false
  clearFrameSuccessTimer()
  clearFrameAutoAdvanceTimer()
  diyStageIndex.value = 2
}

function goToFrameNextStep() {
  frameSolvedTransition.value = false
  clearFrameSuccessTimer()
  clearFrameAutoAdvanceTimer()
  advanceDiyStage(4, 'step')
}

function completeFrameStage() {
  if (!frameAllPiecesPlaced.value) {
    return
  }

  frameSolvedTransition.value = true
  clearFrameSuccessTimer()
  frameSuccessTimer = window.setTimeout(() => {
    if (currentPage.value === 'diy' && diyStageIndex.value === 2) {
      advanceDiyStage(3, 'step')
    }
  }, 280)
}

function isPointerInsideFrameDropZone(clientX: number, clientY: number) {
  const dropZoneRect = frameDropZoneRef.value?.getBoundingClientRect()

  if (!dropZoneRect) {
    return false
  }

  return (
    clientX >= dropZoneRect.left - 8 &&
    clientX <= dropZoneRect.right + 8 &&
    clientY >= dropZoneRect.top - 8 &&
    clientY <= dropZoneRect.bottom + 8
  )
}

function onFramePiecePointerDown(pieceKey: FramePieceKey, event: PointerEvent) {
  if (framePiecePlaced[pieceKey] || frameDraggingPiece.value) {
    return
  }

  const stage = frameStageRef.value
  const button = event.currentTarget as HTMLElement | null

  if (!stage || !button) {
    return
  }

  const stageRect = stage.getBoundingClientRect()
  const buttonRect = button.getBoundingClientRect()

  frameDraggingPiece.value = pieceKey
  frameDragPointerId.value = event.pointerId
  frameDragWidth.value = buttonRect.width
  frameDragHeight.value = buttonRect.height
  frameDragOffsetX.value = event.clientX - buttonRect.left
  frameDragOffsetY.value = event.clientY - buttonRect.top
  frameDragX.value = buttonRect.left - stageRect.left
  frameDragY.value = buttonRect.top - stageRect.top

  window.addEventListener('pointermove', onFramePiecePointerMove)
  window.addEventListener('pointerup', onFramePiecePointerUp)
  window.addEventListener('pointercancel', onFramePiecePointerUp)
  event.preventDefault()
}

function onFramePiecePointerMove(event: PointerEvent) {
  if (!frameDraggingPiece.value || frameDragPointerId.value !== event.pointerId) {
    return
  }

  const stageRect = frameStageRef.value?.getBoundingClientRect()

  if (!stageRect) {
    return
  }

  frameDragX.value = event.clientX - stageRect.left - frameDragOffsetX.value
  frameDragY.value = event.clientY - stageRect.top - frameDragOffsetY.value
  event.preventDefault()
}

function onFramePiecePointerUp(event: PointerEvent) {
  if (!frameDraggingPiece.value || frameDragPointerId.value !== event.pointerId) {
    return
  }

  const placedKey = frameDraggingPiece.value
  const shouldPlace = isPointerInsideFrameDropZone(event.clientX, event.clientY)

  resetFrameDragState()

  if (!shouldPlace) {
    return
  }

  framePiecePlaced[placedKey] = true

  if (framePieceDefinitions.every((piece) => framePiecePlaced[piece.key])) {
    completeFrameStage()
  }
}

function clearDesignAutoAdvanceTimer() {
  if (designAutoAdvanceTimer !== null) {
    window.clearTimeout(designAutoAdvanceTimer)
    designAutoAdvanceTimer = null
  }
}

function releaseDesignPointerCapture(pointerId?: number) {
  const canvas = designCanvasRef.value

  if (pointerId === undefined || !canvas?.hasPointerCapture?.(pointerId)) {
    return
  }

  canvas.releasePointerCapture(pointerId)
}

function resetDesignInteractionState() {
  clearDesignAutoAdvanceTimer()
  designBrushActive.value = false
  designBrushVisible.value = false
  designDrawing.value = false
  designPointerId.value = null
  designRevealProgress.value = 0
  designCompleted.value = false
  designLastPoint = null
  designRevealCells = new Set<number>()
}

function loadDesignBeforeImage() {
  if (!designBeforeImagePromise) {
    designBeforeImagePromise = new Promise((resolve, reject) => {
      const image = new Image()

      image.onload = () => resolve(image)
      image.onerror = () => reject(new Error('设计图纸（绘画前）加载失败'))
      image.src = assets.process.design.paperBefore
    })
  }

  return designBeforeImagePromise
}

async function resetDesignCanvas() {
  const canvas = designCanvasRef.value

  if (!canvas) {
    return
  }

  const renderToken = ++designCanvasRenderToken
  resetDesignInteractionState()
  canvas.width = DESIGN_CANVAS_WIDTH
  canvas.height = DESIGN_CANVAS_HEIGHT

  const context = canvas.getContext('2d')

  if (!context) {
    return
  }

  context.clearRect(0, 0, canvas.width, canvas.height)

  try {
    const image = await loadDesignBeforeImage()

    if (renderToken !== designCanvasRenderToken || designCanvasRef.value !== canvas) {
      return
    }

    context.globalCompositeOperation = 'source-over'
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
  } catch (error) {
    console.error(error)
  }
}

function getDesignCanvasPoint(event: PointerEvent) {
  const canvas = designCanvasRef.value

  if (!canvas) {
    return null
  }

  const rect = canvas.getBoundingClientRect()
  const width = rect.width || 1
  const height = rect.height || 1

  return {
    x: clamp(((event.clientX - rect.left) / width) * canvas.width, 0, canvas.width),
    y: clamp(((event.clientY - rect.top) / height) * canvas.height, 0, canvas.height),
  }
}

function updateDesignBrushPreview(event: PointerEvent) {
  const canvas = designCanvasRef.value

  if (!canvas) {
    return
  }

  const rect = canvas.getBoundingClientRect()
  designBrushPreviewX.value = clamp(event.clientX - rect.left, 0, rect.width)
  designBrushPreviewY.value = clamp(event.clientY - rect.top, 0, rect.height)
}

function markDesignRevealPoint(x: number, y: number, radius: number) {
  const minColumn = Math.max(0, Math.floor((x - radius) / DESIGN_REVEAL_GRID_SIZE))
  const maxColumn = Math.min(
    DESIGN_REVEAL_COLUMNS - 1,
    Math.floor((x + radius) / DESIGN_REVEAL_GRID_SIZE),
  )
  const minRow = Math.max(0, Math.floor((y - radius) / DESIGN_REVEAL_GRID_SIZE))
  const maxRow = Math.min(
    DESIGN_REVEAL_ROWS - 1,
    Math.floor((y + radius) / DESIGN_REVEAL_GRID_SIZE),
  )

  for (let row = minRow; row <= maxRow; row += 1) {
    for (let column = minColumn; column <= maxColumn; column += 1) {
      const cellCenterX = column * DESIGN_REVEAL_GRID_SIZE + DESIGN_REVEAL_GRID_SIZE / 2
      const cellCenterY = row * DESIGN_REVEAL_GRID_SIZE + DESIGN_REVEAL_GRID_SIZE / 2
      const distance = Math.hypot(cellCenterX - x, cellCenterY - y)

      if (distance <= radius + DESIGN_REVEAL_GRID_SIZE * 0.65) {
        designRevealCells.add(row * DESIGN_REVEAL_COLUMNS + column)
      }
    }
  }
}

function completeDesignStage() {
  if (designCompleted.value) {
    return
  }

  const canvas = designCanvasRef.value
  const context = canvas?.getContext('2d')

  if (canvas && context) {
    context.clearRect(0, 0, canvas.width, canvas.height)
  }

  designCompleted.value = true
  designRevealProgress.value = 1
  designBrushActive.value = false
  designBrushVisible.value = false
  designDrawing.value = false
  designPointerId.value = null
  designLastPoint = null
  clearDesignAutoAdvanceTimer()

  designAutoAdvanceTimer = window.setTimeout(() => {
    if (currentPage.value === 'diy' && diyStageIndex.value === 0) {
      advanceDiyStage(getNextDiyStageIndex(0), 'step')
    }
  }, 420)
}

function updateDesignRevealProgress(from: { x: number; y: number }, to: { x: number; y: number }) {
  const distance = Math.hypot(to.x - from.x, to.y - from.y)
  const steps = Math.max(1, Math.ceil(distance / (DESIGN_BRUSH_RADIUS * 0.45)))

  for (let index = 0; index <= steps; index += 1) {
    const ratio = index / steps
    const pointX = from.x + (to.x - from.x) * ratio
    const pointY = from.y + (to.y - from.y) * ratio

    markDesignRevealPoint(pointX, pointY, DESIGN_BRUSH_RADIUS)
  }

  designRevealProgress.value = designRevealCells.size / DESIGN_REVEAL_CELL_COUNT

  if (designRevealProgress.value >= DESIGN_COMPLETE_THRESHOLD) {
    completeDesignStage()
  }
}

function eraseDesignStroke(from: { x: number; y: number }, to: { x: number; y: number }) {
  const canvas = designCanvasRef.value
  const context = canvas?.getContext('2d')

  if (!canvas || !context) {
    return
  }

  context.save()
  context.globalCompositeOperation = 'destination-out'
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.strokeStyle = 'rgba(0, 0, 0, 1)'
  context.lineWidth = DESIGN_BRUSH_RADIUS * 2
  context.beginPath()
  context.moveTo(from.x, from.y)
  context.lineTo(to.x, to.y)
  context.stroke()
  context.beginPath()
  context.arc(to.x, to.y, DESIGN_BRUSH_RADIUS, 0, Math.PI * 2)
  context.fill()
  context.restore()

  updateDesignRevealProgress(from, to)
}

function finishDesignStroke(pointerId?: number) {
  if (pointerId !== undefined && designPointerId.value !== pointerId) {
    return
  }

  releaseDesignPointerCapture(pointerId)
  designDrawing.value = false
  designPointerId.value = null
  designLastPoint = null
}

function onDesignCanvasPointerDown(event: PointerEvent) {
  if (!designBrushActive.value || designCompleted.value) {
    return
  }

  const canvas = designCanvasRef.value
  const point = getDesignCanvasPoint(event)

  if (!canvas || !point) {
    return
  }

  updateDesignBrushPreview(event)
  designBrushVisible.value = true
  designDrawing.value = true
  designPointerId.value = event.pointerId
  designLastPoint = point
  canvas.setPointerCapture?.(event.pointerId)
  eraseDesignStroke(point, point)
  event.preventDefault()
}

function onDesignCanvasPointerMove(event: PointerEvent) {
  if (!designBrushActive.value || designCompleted.value) {
    return
  }

  updateDesignBrushPreview(event)
  designBrushVisible.value = true

  if (!designDrawing.value || designPointerId.value !== event.pointerId) {
    return
  }

  const point = getDesignCanvasPoint(event)

  if (!point) {
    return
  }

  eraseDesignStroke(designLastPoint ?? point, point)
  designLastPoint = point
  event.preventDefault()
}

function onDesignCanvasPointerUp(event: PointerEvent) {
  finishDesignStroke(event.pointerId)
}

function onDesignCanvasPointerEnter(event: PointerEvent) {
  if (!designBrushActive.value || designCompleted.value) {
    return
  }

  updateDesignBrushPreview(event)
  designBrushVisible.value = true
}

function onDesignCanvasPointerLeave() {
  designBrushVisible.value = false
}

function toggleDesignBrush() {
  if (designCompleted.value) {
    return
  }

  designBrushActive.value = !designBrushActive.value

  if (!designBrushActive.value) {
    designBrushVisible.value = false
    finishDesignStroke(designPointerId.value ?? undefined)
  }
}

function openNextDiyStageFromDesign() {
  finishDesignStroke(designPointerId.value ?? undefined)
  clearDesignAutoAdvanceTimer()
  designBrushActive.value = false
  designBrushVisible.value = false
  advanceDiyStage(getNextDiyStageIndex(0), 'step')
}

function clearCoverAutoAdvanceTimer() {
  if (coverAutoAdvanceTimer !== null) {
    window.clearTimeout(coverAutoAdvanceTimer)
    coverAutoAdvanceTimer = null
  }
}

function clearCoverPatternCompleteTimer() {
  if (coverPatternCompleteTimer !== null) {
    window.clearTimeout(coverPatternCompleteTimer)
    coverPatternCompleteTimer = null
  }
}

function releaseCoverPointerCapture(pointerId?: number) {
  const canvas = coverCanvasRef.value

  if (pointerId === undefined || !canvas?.hasPointerCapture?.(pointerId)) {
    return
  }

  canvas.releasePointerCapture(pointerId)
}

function resetCoverInteractionState() {
  clearCoverAutoAdvanceTimer()
  coverTool.value = null
  coverPhase.value = 'glue'
  coverDrawing.value = false
  coverPointerId.value = null
  coverCursorVisible.value = false
  coverGlueProgress.value = 0
  coverPaperProgress.value = 0
  coverLastPoint = null
  coverRevealCells = new Set<number>()
  coverActiveRevealCellIds = new Set<number>()
}

function loadCoverBaseImage() {
  if (!coverBaseImagePromise) {
    coverBaseImagePromise = new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = () => resolve(image)
      image.onerror = () => reject(new Error('扪衬底图加载失败'))
      image.src = assets.process.cover.baseFigure
    })
  }

  return coverBaseImagePromise
}

function loadCoverGlueImage() {
  if (!coverGlueImagePromise) {
    coverGlueImagePromise = new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = () => resolve(image)
      image.onerror = () => reject(new Error('扪衬浆糊图加载失败'))
      image.src = assets.process.cover.glueFigure
    })
  }

  return coverGlueImagePromise
}

function loadCoverPaperImage() {
  if (!coverPaperImagePromise) {
    coverPaperImagePromise = new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = () => resolve(image)
      image.onerror = () => reject(new Error('扪衬灯纸图加载失败'))
      image.src = assets.process.cover.paperFigure
    })
  }

  return coverPaperImagePromise
}

async function buildCoverActiveRevealCellIds(source: 'glue' | 'paper') {
  const image = source === 'glue' ? await loadCoverGlueImage() : await loadCoverPaperImage()
  const analysisCanvas = document.createElement('canvas')
  analysisCanvas.width = COVER_CANVAS_WIDTH
  analysisCanvas.height = COVER_CANVAS_HEIGHT

  const analysisContext = analysisCanvas.getContext('2d', {
    willReadFrequently: true,
  })

  if (!analysisContext) {
    return new Set<number>()
  }

  analysisContext.clearRect(0, 0, analysisCanvas.width, analysisCanvas.height)
  analysisContext.drawImage(image, 0, 0, analysisCanvas.width, analysisCanvas.height)

  const { data } = analysisContext.getImageData(0, 0, analysisCanvas.width, analysisCanvas.height)
  const activeCellIds = new Set<number>()

  for (let row = 0; row < COVER_REVEAL_ROWS; row += 1) {
    const startY = row * COVER_REVEAL_GRID_SIZE
    const endY = Math.min(startY + COVER_REVEAL_GRID_SIZE, COVER_CANVAS_HEIGHT)

    for (let column = 0; column < COVER_REVEAL_COLUMNS; column += 1) {
      const startX = column * COVER_REVEAL_GRID_SIZE
      const endX = Math.min(startX + COVER_REVEAL_GRID_SIZE, COVER_CANVAS_WIDTH)
      let cellHasFigure = false

      for (let y = startY; y < endY && !cellHasFigure; y += 1) {
        for (let x = startX; x < endX; x += 1) {
          const alpha = data[(y * COVER_CANVAS_WIDTH + x) * 4 + 3]

          if (alpha > COVER_MASK_ALPHA_THRESHOLD) {
            activeCellIds.add(row * COVER_REVEAL_COLUMNS + column)
            cellHasFigure = true
            break
          }
        }
      }
    }
  }

  return activeCellIds
}

async function setCoverActiveRevealCellsForPhase(phase: 'glue' | 'paper') {
  try {
    coverActiveRevealCellIds = await buildCoverActiveRevealCellIds(phase)
  } catch (error) {
    console.error(error)
    coverActiveRevealCellIds = new Set<number>()
  }
}

async function drawCoverCanvasSource(source: 'base' | 'glue') {
  const canvas = coverCanvasRef.value

  if (!canvas) {
    return
  }

  const renderToken = ++coverCanvasRenderToken
  canvas.width = COVER_CANVAS_WIDTH
  canvas.height = COVER_CANVAS_HEIGHT

  const context = canvas.getContext('2d')

  if (!context) {
    return
  }

  context.clearRect(0, 0, canvas.width, canvas.height)

  try {
    const image = source === 'base' ? await loadCoverBaseImage() : await loadCoverGlueImage()

    if (renderToken !== coverCanvasRenderToken || coverCanvasRef.value !== canvas) {
      return
    }

    context.globalCompositeOperation = 'source-over'
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
  } catch (error) {
    console.error(error)
  }
}

async function resetCoverCanvas() {
  resetCoverInteractionState()
  await Promise.all([loadCoverPaperImage(), setCoverActiveRevealCellsForPhase('glue')])
  await drawCoverCanvasSource('base')
}

function getCoverCanvasPoint(event: PointerEvent) {
  const canvas = coverCanvasRef.value

  if (!canvas) {
    return null
  }

  const rect = canvas.getBoundingClientRect()
  const width = rect.width || 1
  const height = rect.height || 1

  return {
    x: clamp(((event.clientX - rect.left) / width) * canvas.width, 0, canvas.width),
    y: clamp(((event.clientY - rect.top) / height) * canvas.height, 0, canvas.height),
  }
}

function updateCoverCursorPreview(event: PointerEvent) {
  const canvas = coverCanvasRef.value

  if (!canvas) {
    return
  }

  const rect = canvas.getBoundingClientRect()
  coverCursorX.value = clamp(event.clientX - rect.left, 0, rect.width)
  coverCursorY.value = clamp(event.clientY - rect.top, 0, rect.height)
}

function markCoverRevealPoint(x: number, y: number, radius: number) {
  const minColumn = Math.max(0, Math.floor((x - radius) / COVER_REVEAL_GRID_SIZE))
  const maxColumn = Math.min(
    COVER_REVEAL_COLUMNS - 1,
    Math.floor((x + radius) / COVER_REVEAL_GRID_SIZE),
  )
  const minRow = Math.max(0, Math.floor((y - radius) / COVER_REVEAL_GRID_SIZE))
  const maxRow = Math.min(
    COVER_REVEAL_ROWS - 1,
    Math.floor((y + radius) / COVER_REVEAL_GRID_SIZE),
  )

  for (let row = minRow; row <= maxRow; row += 1) {
    for (let column = minColumn; column <= maxColumn; column += 1) {
      const cellCenterX = column * COVER_REVEAL_GRID_SIZE + COVER_REVEAL_GRID_SIZE / 2
      const cellCenterY = row * COVER_REVEAL_GRID_SIZE + COVER_REVEAL_GRID_SIZE / 2
      const distance = Math.hypot(cellCenterX - x, cellCenterY - y)
      const cellId = row * COVER_REVEAL_COLUMNS + column

      if (
        distance <= radius + COVER_REVEAL_GRID_SIZE * 0.65 &&
        coverActiveRevealCellIds.has(cellId)
      ) {
        coverRevealCells.add(cellId)
      }
    }
  }
}

async function completeCoverPhase() {
  if (coverPhase.value === 'glue') {
    coverGlueProgress.value = 1
    coverTool.value = null
    coverCursorVisible.value = false
    coverDrawing.value = false
    coverPointerId.value = null
    coverLastPoint = null
    coverRevealCells = new Set<number>()
    coverPhase.value = 'paper'
    await drawCoverCanvasSource('glue')
    await setCoverActiveRevealCellsForPhase('paper')
    return
  }

  if (coverPhase.value !== 'paper') {
    return
  }

  const canvas = coverCanvasRef.value
  const context = canvas?.getContext('2d')

  if (canvas && context) {
    context.clearRect(0, 0, canvas.width, canvas.height)
  }

  coverPaperProgress.value = 1
  coverTool.value = null
  coverPhase.value = 'done'
  coverCursorVisible.value = false
  coverDrawing.value = false
  coverPointerId.value = null
  coverLastPoint = null
  clearCoverAutoAdvanceTimer()

  coverAutoAdvanceTimer = window.setTimeout(() => {
    if (currentPage.value === 'diy' && diyStageIndex.value === 4) {
      advanceDiyStage(5, 'step')
    }
  }, 420)
}

function updateCoverRevealProgress(from: { x: number; y: number }, to: { x: number; y: number }) {
  const distance = Math.hypot(to.x - from.x, to.y - from.y)
  const steps = Math.max(1, Math.ceil(distance / (COVER_BRUSH_RADIUS * 0.45)))

  for (let index = 0; index <= steps; index += 1) {
    const ratio = index / steps
    const pointX = from.x + (to.x - from.x) * ratio
    const pointY = from.y + (to.y - from.y) * ratio
    markCoverRevealPoint(pointX, pointY, COVER_BRUSH_RADIUS)
  }

  const activeCellCount = Math.max(coverActiveRevealCellIds.size, 1)
  const progress = coverRevealCells.size / activeCellCount

  if (coverPhase.value === 'glue') {
    coverGlueProgress.value = progress
  } else if (coverPhase.value === 'paper') {
    coverPaperProgress.value = progress
  }

  if (progress >= COVER_COMPLETE_THRESHOLD) {
    void completeCoverPhase()
  }
}

function eraseCoverStroke(from: { x: number; y: number }, to: { x: number; y: number }) {
  const canvas = coverCanvasRef.value
  const context = canvas?.getContext('2d')

  if (!canvas || !context) {
    return
  }

  context.save()
  context.globalCompositeOperation = 'destination-out'
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.strokeStyle = 'rgba(0, 0, 0, 1)'
  context.lineWidth = COVER_BRUSH_RADIUS * 2
  context.beginPath()
  context.moveTo(from.x, from.y)
  context.lineTo(to.x, to.y)
  context.stroke()
  context.beginPath()
  context.arc(to.x, to.y, COVER_BRUSH_RADIUS, 0, Math.PI * 2)
  context.fill()
  context.restore()

  updateCoverRevealProgress(from, to)
}

function finishCoverStroke(pointerId?: number) {
  if (pointerId !== undefined && coverPointerId.value !== pointerId) {
    return
  }

  releaseCoverPointerCapture(pointerId)
  coverDrawing.value = false
  coverPointerId.value = null
  coverLastPoint = null
}

function isCoverToolAvailable(tool: 'glue' | 'paper') {
  return (
    (tool === 'glue' && coverPhase.value === 'glue') ||
    (tool === 'paper' && coverPhase.value === 'paper')
  )
}

function selectCoverTool(tool: 'glue' | 'paper') {
  if (!isCoverToolAvailable(tool)) {
    return
  }

  coverTool.value = tool
}

function onCoverCanvasPointerDown(event: PointerEvent) {
  if (!coverTool.value || !isCoverToolAvailable(coverTool.value) || coverPhase.value === 'done') {
    return
  }

  const canvas = coverCanvasRef.value
  const point = getCoverCanvasPoint(event)

  if (!canvas || !point) {
    return
  }

  updateCoverCursorPreview(event)
  coverCursorVisible.value = true
  coverDrawing.value = true
  coverPointerId.value = event.pointerId
  coverLastPoint = point
  canvas.setPointerCapture?.(event.pointerId)
  eraseCoverStroke(point, point)
  event.preventDefault()
}

function onCoverCanvasPointerMove(event: PointerEvent) {
  if (!coverTool.value || !isCoverToolAvailable(coverTool.value) || coverPhase.value === 'done') {
    return
  }

  updateCoverCursorPreview(event)
  coverCursorVisible.value = true

  if (!coverDrawing.value || coverPointerId.value !== event.pointerId) {
    return
  }

  const point = getCoverCanvasPoint(event)

  if (!point) {
    return
  }

  eraseCoverStroke(coverLastPoint ?? point, point)
  coverLastPoint = point
  event.preventDefault()
}

function onCoverCanvasPointerUp(event: PointerEvent) {
  finishCoverStroke(event.pointerId)
}

function onCoverCanvasPointerEnter(event: PointerEvent) {
  if (!coverTool.value || coverPhase.value === 'done') {
    return
  }

  updateCoverCursorPreview(event)
  coverCursorVisible.value = true
}

function onCoverCanvasPointerLeave() {
  coverCursorVisible.value = false
}

function goToCoverPreviousStage() {
  if (diyStageIndex.value === 4) {
    diyStageIndex.value = 3
    return
  }

  diyStageIndex.value = 4
}

function goToCoverNextStage() {
  if (diyStageIndex.value === 4) {
    if (coverPhase.value !== 'done') {
      showNotice('先完成涂浆糊和贴灯纸。')
      return
    }

    advanceDiyStage(5, 'step')
    return
  }

  advanceDiyStage(5, 'step')
}

function removeCoverPatternDragListeners() {
  window.removeEventListener('pointermove', onCoverPatternPiecePointerMove)
  window.removeEventListener('pointerup', onCoverPatternPiecePointerUp)
  window.removeEventListener('pointercancel', onCoverPatternPiecePointerUp)
}

function resetCoverPatternDragState() {
  removeCoverPatternDragListeners()
  coverPatternDraggingPiece.value = null
  coverPatternDragPointerId.value = null
  coverPatternDragX.value = 0
  coverPatternDragY.value = 0
  coverPatternDragOffsetX.value = 0
  coverPatternDragOffsetY.value = 0
  coverPatternDragWidth.value = 0
  coverPatternDragHeight.value = 0
}

function resetCoverPatternPointerState() {
  coverPatternSelectedPiece.value = null
  coverPatternCursorVisible.value = false
  coverPatternCursorX.value = 0
  coverPatternCursorY.value = 0
}

function resetCoverPatternStage() {
  clearCoverPatternCompleteTimer()
  resetCoverPatternDragState()
  resetCoverPatternPointerState()
  coverPatternPieceUsed.pattern1 = false
  coverPatternPieceUsed.pattern2 = false
  coverPatternPieceUsed.pattern3 = false
  coverPatternPieceUsed.pattern4 = false
  coverPatternSidesPlaced.left = false
  coverPatternSidesPlaced.right = false
}

function selectCoverPatternPiece(pieceKey: PatternPieceKey) {
  if (coverPatternPieceUsed[pieceKey]) {
    return
  }

  coverPatternSelectedPiece.value = pieceKey
}

function updateCoverPatternCursorPreview(event: PointerEvent) {
  const stage = coverPatternStageRef.value

  if (!stage) {
    return
  }

  const rect = stage.getBoundingClientRect()
  coverPatternCursorX.value = clamp(event.clientX - rect.left, 0, rect.width)
  coverPatternCursorY.value = clamp(event.clientY - rect.top, 0, rect.height)
}

function onCoverPatternStagePointerMove(event: PointerEvent) {
  if (!coverPatternSelectedPiece.value) {
    return
  }

  updateCoverPatternCursorPreview(event)
}

function onCoverPatternFigurePointerEnter(event: PointerEvent) {
  if (!coverPatternSelectedPiece.value) {
    return
  }

  updateCoverPatternCursorPreview(event)
  coverPatternCursorVisible.value = true
}

function onCoverPatternFigurePointerLeave() {
  coverPatternCursorVisible.value = false
}

function placeCoverPatternPiece(pieceKey: PatternPieceKey, dropSide: 'left' | 'right' | null) {
  if (!dropSide || coverPatternSidesPlaced[dropSide]) {
    return false
  }

  coverPatternSidesPlaced[dropSide] = true
  coverPatternPieceUsed[pieceKey] = true

  if (coverPatternSelectedPiece.value === pieceKey) {
    resetCoverPatternPointerState()
  }

  if (coverPatternCompleted.value) {
    completeCoverPatternStage()
  }

  return true
}

function onCoverPatternFigurePointerDown(event: PointerEvent) {
  if (!coverPatternSelectedPiece.value) {
    return
  }

  updateCoverPatternCursorPreview(event)
  const dropSide = getCoverPatternDropSide(event.clientX, event.clientY)

  placeCoverPatternPiece(coverPatternSelectedPiece.value, dropSide)
}

function getCoverPatternDropSide(clientX: number, clientY: number) {
  const dropZoneRect = coverPatternDropZoneRef.value?.getBoundingClientRect()

  if (!dropZoneRect) {
    return null
  }

  const withinZone =
    clientX >= dropZoneRect.left &&
    clientX <= dropZoneRect.right &&
    clientY >= dropZoneRect.top &&
    clientY <= dropZoneRect.bottom

  if (!withinZone) {
    return null
  }

  const midpointX = dropZoneRect.left + dropZoneRect.width / 2
  return clientX < midpointX ? 'left' : 'right'
}

function completeCoverPatternStage() {
  if (!coverPatternCompleted.value) {
    return
  }

  clearCoverPatternCompleteTimer()
  coverPatternCompleteTimer = window.setTimeout(() => {
    if (currentPage.value === 'diy' && diyStageIndex.value === 5) {
      advanceDiyStage(6, 'step')
    }
  }, 260)
}

function onCoverPatternPiecePointerDown(pieceKey: PatternPieceKey, event: PointerEvent) {
  if (coverPatternPieceUsed[pieceKey] || coverPatternDraggingPiece.value) {
    return
  }

  const stage = coverPatternStageRef.value
  const button = event.currentTarget as HTMLElement | null

  if (!stage || !button) {
    return
  }

  resetCoverPatternPointerState()

  const stageRect = stage.getBoundingClientRect()
  const buttonRect = button.getBoundingClientRect()

  coverPatternDraggingPiece.value = pieceKey
  coverPatternDragPointerId.value = event.pointerId
  coverPatternDragWidth.value = buttonRect.width
  coverPatternDragHeight.value = buttonRect.height
  coverPatternDragOffsetX.value = event.clientX - buttonRect.left
  coverPatternDragOffsetY.value = event.clientY - buttonRect.top
  coverPatternDragX.value = buttonRect.left - stageRect.left
  coverPatternDragY.value = buttonRect.top - stageRect.top

  window.addEventListener('pointermove', onCoverPatternPiecePointerMove)
  window.addEventListener('pointerup', onCoverPatternPiecePointerUp)
  window.addEventListener('pointercancel', onCoverPatternPiecePointerUp)
  event.preventDefault()
}

function onCoverPatternPiecePointerMove(event: PointerEvent) {
  if (!coverPatternDraggingPiece.value || coverPatternDragPointerId.value !== event.pointerId) {
    return
  }

  const stageRect = coverPatternStageRef.value?.getBoundingClientRect()

  if (!stageRect) {
    return
  }

  coverPatternDragX.value = event.clientX - stageRect.left - coverPatternDragOffsetX.value
  coverPatternDragY.value = event.clientY - stageRect.top - coverPatternDragOffsetY.value
  event.preventDefault()
}

function onCoverPatternPiecePointerUp(event: PointerEvent) {
  if (!coverPatternDraggingPiece.value || coverPatternDragPointerId.value !== event.pointerId) {
    return
  }

  const placedKey = coverPatternDraggingPiece.value
  const dropSide = getCoverPatternDropSide(event.clientX, event.clientY)

  resetCoverPatternDragState()
  placeCoverPatternPiece(placedKey, dropSide)
}

function goToCoverPatternPreviousStage() {
  if (diyStageIndex.value === 5) {
    diyStageIndex.value = 4
    return
  }

  diyStageIndex.value = 5
}

function goToCoverPatternNextStage() {
  if (diyStageIndex.value === 5) {
    if (!coverPatternCompleted.value) {
      showNotice('先把图案拖到灯面左右两边。')
      return
    }

    advanceDiyStage(6, 'step')
    return
  }

  advanceDiyStage(7, 'step')
}

function resetAssemblePointerState() {
  assembleSelectedPiece.value = null
  assembleCursorVisible.value = false
  assembleCursorX.value = 0
  assembleCursorY.value = 0
}

function removeAssembleDragListeners() {
  window.removeEventListener('pointermove', onAssemblePiecePointerMove)
  window.removeEventListener('pointerup', onAssemblePiecePointerUp)
  window.removeEventListener('pointercancel', onAssemblePiecePointerUp)
}

function resetAssembleDragState() {
  removeAssembleDragListeners()
  assembleDraggingPiece.value = null
  assembleDragPointerId.value = null
  assembleDragX.value = 0
  assembleDragY.value = 0
  assembleDragOffsetX.value = 0
  assembleDragOffsetY.value = 0
  assembleDragWidth.value = 0
  assembleDragHeight.value = 0
}

function resetAssembleStage() {
  resetAssemblePointerState()
  resetAssembleDragState()
  assemblePlacedTargets.topLeft = false
  assemblePlacedTargets.topRight = false
  assemblePlacedTargets.bottomLeft = false
  assemblePlacedTargets.bottomCenter = false
}

function selectAssemblePiece(pieceKey: AssemblePieceKey) {
  if (!assemblePieceAvailability.value[pieceKey]) {
    return
  }

  assembleSelectedPiece.value = pieceKey
}

function updateAssembleCursorPreview(event: PointerEvent) {
  const stage = assembleStageRef.value

  if (!stage) {
    return
  }

  const rect = stage.getBoundingClientRect()
  assembleCursorX.value = clamp(event.clientX - rect.left, 0, rect.width)
  assembleCursorY.value = clamp(event.clientY - rect.top, 0, rect.height)
}

function onAssembleStagePointerMove(event: PointerEvent) {
  if (assembleDraggingPiece.value) {
    return
  }

  if (!assembleSelectedPiece.value) {
    return
  }

  updateAssembleCursorPreview(event)
}

function onAssembleFigurePointerEnter(event: PointerEvent) {
  if (!assembleSelectedPiece.value) {
    return
  }

  updateAssembleCursorPreview(event)
  assembleCursorVisible.value = true
}

function onAssembleFigurePointerLeave() {
  assembleCursorVisible.value = false
}

function placeAssemblePiece(pieceKey: AssemblePieceKey, targetKey: AssembleTargetKey | null, mode: 'click' | 'drag') {
  if (!canPlaceAssemblePieceOnTarget(pieceKey, targetKey)) {
    if (pieceKey === 'piece4') {
      resetAssemblePointerState()
    }

    return false
  }

  if (targetKey) {
    assemblePlacedTargets[targetKey] = true
  }

  if (mode === 'click') {
    if (pieceKey !== 'piece1' || (assemblePlacedTargets.topLeft && assemblePlacedTargets.topRight)) {
      resetAssemblePointerState()
    }

    if (pieceKey === 'piece1' && !(assemblePlacedTargets.topLeft && assemblePlacedTargets.topRight)) {
      assembleCursorVisible.value = true
    }
  }

  if (assembleCompleted.value) {
    window.setTimeout(() => {
      if (currentPage.value === 'diy' && diyStageIndex.value === 7) {
        advanceDiyStage(8, 'step')
      }
    }, 240)
  }

  return true
}

function getAssembleTargetByPoint(clientX: number, clientY: number) {
  const figureRect = assembleFigureRef.value?.getBoundingClientRect()

  if (!figureRect) {
    return null
  }

  const x = (clientX - figureRect.left) / figureRect.width
  const y = (clientY - figureRect.top) / figureRect.height

  if (x < 0 || x > 1 || y < 0 || y > 1) {
    return null
  }

  if (x >= 0.14 && x <= 0.42 && y >= 0.12 && y <= 0.38) {
    return 'topLeft' as AssembleTargetKey
  }

  if (x >= 0.58 && x <= 0.86 && y >= 0.12 && y <= 0.38) {
    return 'topRight' as AssembleTargetKey
  }

  if (x >= 0.24 && x <= 0.44 && y >= 0.7 && y <= 0.94) {
    return 'bottomLeft' as AssembleTargetKey
  }

  if (x >= 0.42 && x <= 0.79 && y >= 0.68 && y <= 0.98) {
    return 'bottomCenter' as AssembleTargetKey
  }

  return null
}

function canPlaceAssemblePieceOnTarget(pieceKey: AssemblePieceKey, targetKey: AssembleTargetKey | null) {
  if (!targetKey) {
    return false
  }

  if (pieceKey === 'piece1') {
    return targetKey === 'topLeft' || targetKey === 'topRight'
  }

  if (pieceKey === 'piece2') {
    return targetKey === 'bottomLeft'
  }

  if (pieceKey === 'piece3') {
    return targetKey === 'bottomCenter'
  }

  return false
}

function onAssembleFigurePointerDown(event: PointerEvent) {
  if (!assembleSelectedPiece.value) {
    return
  }

  updateAssembleCursorPreview(event)
  const targetKey = getAssembleTargetByPoint(event.clientX, event.clientY)
  placeAssemblePiece(assembleSelectedPiece.value, targetKey, 'click')
}

function onAssemblePiecePointerDown(pieceKey: AssemblePieceKey, event: PointerEvent) {
  if (!assemblePieceAvailability.value[pieceKey]) {
    return
  }

  const stage = assembleStageRef.value
  const button = event.currentTarget as HTMLElement | null

  if (!stage || !button) {
    return
  }

  resetAssemblePointerState()

  const stageRect = stage.getBoundingClientRect()
  const buttonRect = button.getBoundingClientRect()

  assembleDraggingPiece.value = pieceKey
  assembleDragPointerId.value = event.pointerId
  assembleDragWidth.value = buttonRect.width
  assembleDragHeight.value = buttonRect.height
  assembleDragOffsetX.value = event.clientX - buttonRect.left
  assembleDragOffsetY.value = event.clientY - buttonRect.top
  assembleDragX.value = buttonRect.left - stageRect.left
  assembleDragY.value = buttonRect.top - stageRect.top

  window.addEventListener('pointermove', onAssemblePiecePointerMove)
  window.addEventListener('pointerup', onAssemblePiecePointerUp)
  window.addEventListener('pointercancel', onAssemblePiecePointerUp)
  event.preventDefault()
}

function onAssemblePiecePointerMove(event: PointerEvent) {
  if (!assembleDraggingPiece.value || assembleDragPointerId.value !== event.pointerId) {
    return
  }

  const stageRect = assembleStageRef.value?.getBoundingClientRect()

  if (!stageRect) {
    return
  }

  assembleDragX.value = event.clientX - stageRect.left - assembleDragOffsetX.value
  assembleDragY.value = event.clientY - stageRect.top - assembleDragOffsetY.value
  event.preventDefault()
}

function onAssemblePiecePointerUp(event: PointerEvent) {
  if (!assembleDraggingPiece.value || assembleDragPointerId.value !== event.pointerId) {
    return
  }

  const pieceKey = assembleDraggingPiece.value
  const targetKey = getAssembleTargetByPoint(event.clientX, event.clientY)

  resetAssembleDragState()
  placeAssemblePiece(pieceKey, targetKey, 'drag')
}

function goToAssemblePreviousStage() {
  if (diyStageIndex.value === 7) {
    diyStageIndex.value = 6
    return
  }

  diyStageIndex.value = 7
}

function goToAssembleNextStage() {
  if (diyStageIndex.value === 7) {
    if (!assembleCompleted.value) {
      showNotice('先把灯饰装配完整。')
      return
    }

    advanceDiyStage(8, 'step')
    return
  }

  advanceDiyStage(9, 'final')
}

function handleNav(target: BottomNavItem['key']) {
  if (target === 'home') {
    goToPage('home')
    return
  }

  if (target === 'make') {
    goToPage('make')
    return
  }

  if (target === 'scene') {
    goToPage('scene')
    return
  }

  if (target === 'community') {
    goToPage('community')
    return
  }

  goToPage('mine')
}

function openSceneCard(sceneKey: string) {
  if (sceneKey === 'festival') {
    scenePopupOpen.value = false
    goToPage('sceneFestival')
    return
  }

  showNotice('这个场景入口先接好了，后续我再继续补具体互动。')
}

function openFestivalFishPopup() {
  playEffect(assets.audio.scenePopupTrack)
  scenePopupOpen.value = true
}

function setCommunitySlide(index: number) {
  communitySlideIndex.value = index
}

function openCommunityPlaza() {
  goToPage('communityPlaza')
}

function focusCommunityPlazaSearch() {
  nextTick(() => {
    communityPlazaSearchRef.value?.focus()
  })
}

function selectCommunitySearchSuggestion(topic: string) {
  communitySearchQuery.value = topic.replace(/#/g, '')
  focusCommunityPlazaSearch()
}

function openCommunityDetail(activityId: number, backTarget: Page = 'community') {
  const nextIndex = communityActivities.findIndex((item) => item.id === activityId)

  if (nextIndex >= 0) {
    communitySlideIndex.value = nextIndex
  }

  communityDetailBackTarget.value = backTarget
  goToPage('communityDetail')
}

function goBackFromCommunityDetail() {
  goToPage(communityDetailBackTarget.value)
}

function closeFestivalFishPopup() {
  scenePopupOpen.value = false
}

function openHonorWall() {
  goToPage('honorWall')
}

function openHonorPopup() {
  honorPopupOpen.value = true
}

function closeHonorPopup() {
  honorPopupOpen.value = false
}

function openFavorites() {
  goToPage('favorites')
}

function getLanternSlideStyle(index: number) {
  const relativeOffset = index - makeLanternIndex.value + makeDragOffsetX.value / 220
  const distance = Math.abs(relativeOffset)
  const translateX = relativeOffset * 236
  const translateY = distance * 8
  const scale = clamp(1 - distance * 0.3, 0.5, 1.06)
  const opacity = clamp(1 - distance * 0.34, 0.18, 1)
  const zIndex = Math.max(1, 10 - Math.round(distance * 3))

  return {
    transform: `translate3d(calc(-50% + ${translateX}px), ${translateY}px, 0) scale(${scale})`,
    opacity,
    zIndex,
  }
}

function selectLantern(index: number) {
  if (makeDragMoved.value) {
    return
  }

  makeLanternIndex.value = index
}

function onMakeCarouselPointerDown(event: PointerEvent) {
  const carousel = makeCarouselRef.value

  if (!carousel) {
    return
  }

  makeDragPointerId.value = event.pointerId
  makeDragStartX.value = event.clientX
  makeDragOffsetX.value = 0
  makeDragMoved.value = false

  carousel.setPointerCapture?.(event.pointerId)
}

function onMakeCarouselPointerMove(event: PointerEvent) {
  if (makeDragPointerId.value !== event.pointerId) {
    return
  }

  makeDragOffsetX.value = event.clientX - makeDragStartX.value

  if (Math.abs(makeDragOffsetX.value) > 10) {
    makeDragMoved.value = true
  }
}

function finishMakeCarouselDrag(pointerId?: number) {
  if (pointerId !== undefined && makeCarouselRef.value?.hasPointerCapture?.(pointerId)) {
    makeCarouselRef.value.releasePointerCapture(pointerId)
  }

  if (makeDragOffsetX.value <= -68) {
    changeLantern(1)
  } else if (makeDragOffsetX.value >= 68) {
    changeLantern(-1)
  }

  makeDragPointerId.value = null
  makeDragOffsetX.value = 0

  window.setTimeout(() => {
    makeDragMoved.value = false
  }, 0)
}

function onScenePointerDown(event: PointerEvent) {
  const stage = sceneFestivalStageRef.value

  if (!stage) {
    return
  }

  scenePointerId.value = event.pointerId
  sceneDragStartX.value = event.clientX
  sceneDragStartPercent.value = scenePanPercent.value
  sceneDragging.value = true

  stage.setPointerCapture?.(event.pointerId)
}

function onScenePointerMove(event: PointerEvent) {
  if (!sceneDragging.value || scenePointerId.value !== event.pointerId) {
    return
  }

  const stage = sceneFestivalStageRef.value

  if (!stage || !stage.clientWidth) {
    return
  }

  const deltaPercent =
    ((sceneDragStartX.value - event.clientX) / (stage.clientWidth * FESTIVAL_TRACK_WIDTH)) * 100

  scenePanPercent.value = clamp(
    sceneDragStartPercent.value + deltaPercent,
    0,
    FESTIVAL_MAX_PAN_PERCENT,
  )
}

function finishSceneDrag(pointerId?: number) {
  if (pointerId !== undefined && sceneFestivalStageRef.value?.hasPointerCapture?.(pointerId)) {
    sceneFestivalStageRef.value.releasePointerCapture(pointerId)
  }

  scenePointerId.value = null
  sceneDragging.value = false
}

</script>

<template>
  <div
    class="app-shell"
    :style="{
      '--status-bar-image': `url('${iphoneStatusBarImage}')`,
      '--home-indicator-image': `url('${iphoneHomeIndicatorImage}')`,
    }"
  >

    <section
      v-if="currentPage === 'onboarding'"
      class="page onboarding-page"
    >
      <div class="onboarding-shell">
        <div
          ref="onboardingViewportRef"
          class="onboarding-viewport"
          @pointerdown="onOnboardingPointerDown"
          @pointermove="onOnboardingPointerMove"
          @pointerup="finishOnboardingSwipe($event.pointerId)"
          @pointercancel="finishOnboardingSwipe($event.pointerId)"
          @lostpointercapture="finishOnboardingSwipe($event.pointerId)"
          @contextmenu.prevent
        >
          <article
            v-for="(slide, index) in onboardingSlides"
            :key="slide.key"
            class="onboarding-slide"
            :style="getOnboardingSlideStyle(index)"
          >
            <div class="onboarding-slide__artboard" :style="getOnboardingArtboardStyle(slide.key)">
              <div class="onboarding-slide__background" :style="{ backgroundImage: `url('${slide.background}')` }" />
              <img
                class="onboarding-slide__circle onboarding-slide__circle--primary"
                :class="`onboarding-slide__circle--${slide.key}-primary`"
                :src="slide.circlePrimary"
                alt=""
                aria-hidden="true"
              />
              <img
                class="onboarding-slide__circle onboarding-slide__circle--secondary"
                :class="`onboarding-slide__circle--${slide.key}-secondary`"
                :src="slide.circleSecondary"
                alt=""
                aria-hidden="true"
              />
              <img
                class="onboarding-slide__lantern"
                :class="`onboarding-slide__lantern--${slide.key}`"
                :src="slide.lantern"
                alt="引导页花灯展示"
              />
              <img
                class="onboarding-slide__slogan"
                :class="`onboarding-slide__slogan--${slide.key}`"
                :src="slide.slogan"
                :alt="slide.sloganAlt"
              />
              <button
                v-if="slide.key === 'slide-3'"
                class="onboarding-slide__next"
                type="button"
                @click="stepOnboarding(1)"
              >
                <img :src="assets.onboarding.nextButton" alt="下一个" />
              </button>
            </div>
          </article>
        </div>

        <div class="onboarding-progress" aria-label="引导页进度">
          <button
            v-for="(slide, index) in onboardingSlides"
            :key="slide.key"
            class="onboarding-progress__item"
            :class="{ 'onboarding-progress__item--active': index === onboardingSlideIndex }"
            :aria-label="`查看第${index + 1}个引导页`"
            type="button"
            @click="setOnboardingSlide(index)"
          >
            <img
              :src="index === onboardingSlideIndex ? assets.onboarding.indicatorActive : assets.onboarding.indicatorInactive"
              :alt="index === onboardingSlideIndex ? `当前在第${index + 1}页` : `切换到第${index + 1}页`"
            />
          </button>
        </div>
      </div>
    </section>

    <section
      v-else-if="currentPage === 'loginWelcome'"
      class="page auth-page"
    >
      <div
        class="auth-layout"
        :style="{ backgroundImage: `url('${assets.auth.welcomeBackground}')` }"
      >
        <img class="auth-logo auth-logo--welcome" :src="assets.auth.welcomeLogo" alt="灯耀佛山" />

        <div class="auth-actions">
          <button class="auth-image-btn" type="button" @click="openPhoneLogin">
            <img :src="assets.auth.phoneLogin" alt="手机号登录" />
          </button>
          <button class="auth-image-btn" type="button" @click="handleAuthPlaceholder">
            <img :src="assets.auth.wechatLogin" alt="微信登录" />
          </button>
          <button class="auth-image-btn" type="button" @click="handleAuthPlaceholder">
            <img :src="assets.auth.qqLogin" alt="QQ登录" />
          </button>
        </div>
      </div>
    </section>

    <section
      v-else-if="currentPage === 'loginPhone'"
      class="page auth-page"
    >
      <div
        class="auth-layout"
        :style="{ backgroundImage: `url('${assets.auth.phoneBackground}')` }"
      >
        <img class="auth-logo auth-logo--phone" :src="assets.auth.phoneLogo" alt="灯耀佛山" />

        <div class="auth-form">
          <label class="auth-field auth-field--phone">
            <img
              class="auth-field__base"
              :src="phone ? assets.auth.inputFilled : assets.auth.phonePlaceholder"
              alt=""
              aria-hidden="true"
            />
            <img class="auth-field__icon auth-field__icon--phone" :src="assets.auth.phoneIcon" alt="" aria-hidden="true" />
            <img v-if="!phone" class="auth-field__ghost" :src="assets.auth.phonePlaceholder" alt="" aria-hidden="true" />
            <input v-model="phone" class="auth-field__input" type="tel" />
          </label>

          <label class="auth-field auth-field--password">
            <img
              class="auth-field__base"
              :src="password ? assets.auth.inputFilled : assets.auth.passwordPlaceholder"
              alt=""
              aria-hidden="true"
            />
            <img class="auth-field__icon auth-field__icon--lock" :src="assets.auth.lockIcon" alt="" aria-hidden="true" />
            <img
              v-if="!password"
              class="auth-field__ghost"
              :src="assets.auth.passwordPlaceholder"
              alt=""
              aria-hidden="true"
            />
            <input
              v-model="password"
              class="auth-field__input"
              type="password"
              @keyup.enter="submitLogin"
            />
          </label>

          <button class="auth-submit" type="button" @click="submitLogin">
            <img :src="assets.auth.submit" alt="登录" />
          </button>
        </div>
      </div>
    </section>

    <section v-else-if="currentPage === 'home'" class="page mobile-page">
      <div
        class="page-scroll home-scroll"
        :class="{
          'home-scroll--viewer': homeModelOpen,
          'home-scroll--opening': homeModelOpening,
        }"
        :style="{
          backgroundImage: `url('${assets.home.background}')`,
        }"
      >
          <div
            v-if="!homeModelOpen"
            class="home-fullpage"
            :class="{
              'home-fullpage--dragging': homeTouching,
              'home-fullpage--detail-open': homePanelIndex === 1,
              'home-fullpage--model-opening': homeModelOpening,
            }"
            :style="homeFullpageStyle"
            @touchstart="onHomeTouchStart"
            @touchmove="onHomeTouchMove"
            @touchend="onHomeTouchEnd"
            @touchcancel="onHomeTouchEnd"
          >
            <div class="home-panel home-panel--hero">
              <div class="home-hero">
                <div class="home-top-actions">
                  <div class="home-top-actions__left">
                    <button class="home-action home-action--left" type="button" @click="openTopAction('calendar')">
                      <img :src="assets.home.calendarIcon" alt="日历" />
                    </button>
                    <button class="home-action home-action--left" type="button" @click="openTopAction('history')">
                      <img :src="assets.home.historyIcon" alt="历史" />
                    </button>
                  </div>
                  <button class="home-action home-action--right" type="button" @click="openTopAction('category')">
                    <img :src="assets.home.categoryIcon" alt="种类" />
                  </button>
                </div>

                <div class="home-showcase">
                  <div class="home-stage">
                    <div class="lantern-glow" />
                    <div class="home-model-trigger">
                      <span class="home-model-trigger__halo" />
                      <model-viewer
                        class="home-model home-model--inline"
                        :src="assets.model"
                        alt="宫灯3D模型"
                        camera-controls
                        auto-rotate
                        interaction-prompt="none"
                        shadow-intensity="1"
                        exposure="1.1"
                        @pointerdown="onHomeModelInlinePointerDown"
                        @pointermove="onHomeModelInlinePointerMove"
                        @pointerup="onHomeModelInlinePointerUp"
                        @pointercancel="onHomeModelInlinePointerCancel"
                        @click="onHomeModelInlineClick"
                      />
                    </div>
                    <div class="home-plate">
                      <img :src="assets.home.plate" alt="宫灯介绍牌" />
                      <button
                        class="audio-toggle audio-toggle--home"
                        type="button"
                        :aria-label="musicToggleAlt"
                        @click.stop="toggleMusicPlayback"
                        @pointerdown.stop
                        @touchstart.stop
                        @touchend.stop
                      >
                        <img :src="musicToggleIcon" :alt="musicToggleAlt" />
                      </button>
                    </div>
                  </div>

                  <button
                    class="home-scroll-hint"
                    type="button"
                    :disabled="homeModelOpening"
                    @click="snapHomeToDetail()"
                    @pointerdown="onHomeHintPointerDown"
                    @pointermove="onHomeHintPointerMove"
                    @pointerup="onHomeHintPointerUp"
                    @pointercancel="onHomeHintPointerUp"
                  >
                    <img :src="assets.home.scrollHint" alt="向下滑动查看彩灯详情" />
                  </button>
                </div>
              </div>
            </div>

            <div class="home-panel home-panel--detail">
              <div
                class="home-detail-screen"
                :style="{
                  backgroundImage: `linear-gradient(rgba(249, 242, 224, 0.84), rgba(249, 242, 224, 0.92)), url('${assets.detail.background}')`,
                }"
              >
                <header class="detail-page-header">
                  <button class="detail-page-header__back" type="button" @click="snapHomeToHero">
                    <img :src="assets.detail.backButton" alt="返回首页" />
                  </button>
                  <h1>宫灯介绍</h1>
                  <span class="detail-page-header__space" />
                </header>

                <div class="home-detail">
                  <div class="detail-hero">
                    <img class="detail-lamp" :src="assets.detail.lamp" alt="宫灯" />
                    <img class="detail-tags" :src="assets.detail.tags" alt="宫灯标签" />
                  </div>
                  <div class="detail-copy">
                    <img :src="assets.detail.intro" alt="宫灯介绍" />
                    <img :src="assets.detail.features" alt="造型特征" />
                  </div>
                </div>
              </div>
            </div>

            <div v-if="homeModelOpening" class="home-opening-aura" aria-hidden="true" />
          </div>

          <transition name="home-viewer-fade">
            <div v-if="homeModelOpen" class="home-viewer" @click.self="closeHomeModelPreview">
              <div class="home-viewer__glow" />
              <model-viewer
                class="home-model home-model--viewer"
                :src="assets.model"
                alt="宫灯3D模型"
                camera-controls
                auto-rotate
                interaction-prompt="none"
                shadow-intensity="1"
                exposure="1.1"
              />
            </div>
          </transition>
      </div>

      <nav
        v-if="!homeModelOpen && homePanelIndex !== 1"
        class="bottom-nav"
        :class="{ 'bottom-nav--hidden': homeModelOpening }"
        :style="bottomNavStyle"
      >
        <button
          v-for="item in bottomNavItems"
          :key="item.key"
          class="bottom-nav__item"
          :class="{ 'bottom-nav__item--active': activeNav === item.key }"
          type="button"
          :aria-label="item.label"
          @click="handleNav(item.key)"
        >
          <img class="bottom-nav__icon" :src="getBottomNavIcon(item)" alt="" aria-hidden="true" />
        </button>
      </nav>
    </section>

    <section v-else-if="currentPage === 'calendar'" class="page mobile-page">
      <div
        class="page-scroll inner-scroll inner-scroll--calendar"
        :style="{
          backgroundImage: `url('${assets.calendar.background}')`,
        }"
      >
        <header class="inner-header">
          <button class="back-btn" type="button" @click="goToPage('home')">
            <img :src="assets.shared.backButton" alt="返回首页" />
          </button>
          <h1>花灯日历</h1>
          <div class="header-space" />
          </header>

          <div class="calendar-card">
            <img
              class="calendar-card__decoration calendar-card__decoration--top-left"
              :src="assets.calendar.topLeftDecoration"
              alt=""
              aria-hidden="true"
            />
            <img
              class="calendar-card__decoration calendar-card__decoration--bottom-right"
              :src="assets.calendar.bottomRightDecoration"
              alt=""
              aria-hidden="true"
            />
            <button class="calendar-title calendar-title--trigger" type="button" @click="openCalendarPicker">
              {{ calendarTitleText }}
            </button>
            <div class="calendar-grid">
            <button
              v-for="(day, index) in calendarCells"
              :key="`${day ?? 'empty'}-${index}`"
              class="calendar-day"
              :class="{
                'calendar-day--empty': !day,
                'calendar-day--signed': day ? isDateSigned(day) : false,
              }"
              :style="getCalendarDayStyle(day)"
              type="button"
              :disabled="!day"
              @click="day && signAndSelectDate(day)"
            >
              <span class="calendar-day__text">{{ day }}</span>
            </button>
          </div>
        </div>

        <div class="calendar-detail">
          <img :src="activeCalendarContent.image" alt="花灯日历下方宫灯展示" />
        </div>

        <transition name="calendar-picker-overlay">
          <div v-if="calendarPickerOpen" class="calendar-picker-mask" @click.self="closeCalendarPicker">
            <div class="calendar-picker">
              <h2 class="calendar-picker__title">请选择日期</h2>
              <div class="calendar-picker__columns">
                <div
                  ref="calendarYearWheelRef"
                  class="calendar-picker__wheel"
                  @scroll="onCalendarWheelScroll('year', $event)"
                  @pointerdown="onCalendarWheelPointerDown('year', $event)"
                  @pointermove="onCalendarWheelPointerMove('year', $event)"
                  @pointerup="onCalendarWheelPointerUp('year', $event)"
                  @pointercancel="onCalendarWheelPointerUp('year', $event)"
                >
                  <button
                    v-for="year in calendarYearOptions"
                    :key="year"
                    class="calendar-picker__wheel-item"
                    :class="{ 'calendar-picker__option--active': year === selectedYear }"
                    type="button"
                    @click.stop="selectCalendarYear(year)"
                  >
                    {{ year }}
                  </button>
                </div>
                <span class="calendar-picker__unit">年</span>

                <div
                  ref="calendarMonthWheelRef"
                  class="calendar-picker__wheel calendar-picker__wheel--month"
                  @scroll="onCalendarWheelScroll('month', $event)"
                  @pointerdown="onCalendarWheelPointerDown('month', $event)"
                  @pointermove="onCalendarWheelPointerMove('month', $event)"
                  @pointerup="onCalendarWheelPointerUp('month', $event)"
                  @pointercancel="onCalendarWheelPointerUp('month', $event)"
                >
                  <button
                    v-for="month in calendarMonthOptions"
                    :key="month"
                    class="calendar-picker__wheel-item"
                    :class="{ 'calendar-picker__option--active': month === selectedMonth }"
                    type="button"
                    @click.stop="selectCalendarMonth(month)"
                  >
                    {{ month }}
                  </button>
                </div>
                <span class="calendar-picker__unit">月</span>

                <div
                  ref="calendarDayWheelRef"
                  class="calendar-picker__wheel"
                  @scroll="onCalendarWheelScroll('day', $event)"
                  @pointerdown="onCalendarWheelPointerDown('day', $event)"
                  @pointermove="onCalendarWheelPointerMove('day', $event)"
                  @pointerup="onCalendarWheelPointerUp('day', $event)"
                  @pointercancel="onCalendarWheelPointerUp('day', $event)"
                >
                  <button
                    v-for="day in calendarDayOptions"
                    :key="day"
                    class="calendar-picker__wheel-item"
                    :class="{ 'calendar-picker__option--active': day === selectedDate }"
                    type="button"
                    @click.stop="selectCalendarDay(day)"
                  >
                    {{ day }}
                  </button>
                </div>
                <span class="calendar-picker__unit">日</span>
              </div>
            </div>
          </div>
        </transition>
      </div>
    </section>

    <section v-else-if="currentPage === 'history'" class="page mobile-page">
      <div class="page-scroll history-scroll">
        <button class="history-back-hotspot" type="button" @click="goToPage('home')">
          <span class="sr-only">返回首页</span>
        </button>

        <div
          class="history-canvas"
          :style="{
            backgroundImage: `url('${assets.history.background}')`,
          }"
        />
      </div>
    </section>

    <section v-else-if="currentPage === 'category'" class="page mobile-page">
      <div
        class="page-scroll category-scroll"
        :style="{
          backgroundImage: `url('${assets.category.background}')`,
        }"
      >
        <button class="category-back-btn" type="button" @click="goToPage('home')">
            <img :src="assets.shared.backButton" alt="返回首页" />
        </button>

        <div class="category-list">
          <button
            v-for="card in categoryCards"
            :key="card.key"
            class="category-card"
            type="button"
            :aria-label="card.active ? `进入${card.name}种类页` : `查看${card.name}`"
            @click="card.active ? goToPage('kinds') : showNotice('这个分类入口先保留，后续再补内容。')"
          >
            <img :src="card.image" :alt="card.name" />
          </button>
        </div>
      </div>
    </section>

    <section v-else-if="currentPage === 'kinds'" class="page mobile-page">
      <div
        class="page-scroll inner-scroll"
        :style="{
          backgroundImage: `linear-gradient(rgba(251, 246, 231, 0.93), rgba(251, 246, 231, 0.96)), url('${assets.kinds.background}')`,
        }"
      >
        <header class="inner-header">
          <button class="back-btn" type="button" @click="goToPage('category')">
            <img :src="assets.shared.backButton" alt="返回分类页" />
          </button>
          <h1>彩扎灯种类</h1>
          <div class="header-space" />
        </header>

        <div class="kind-grid">
          <article
            v-for="kind in kindCards"
            :key="kind.key"
            class="kind-card kind-card--interactive"
            @click="openKindPage(kind.key)"
          >
            <img class="kind-card__image" :src="kind.image" :alt="kind.name" />
            <div class="kind-card__foot">
              <button
                class="favorite-btn"
                type="button"
                :aria-label="`收藏${kind.name}`"
                @click.stop="toggleFavorite(kind.key)"
              >
                <img
                  :src="favoriteKinds.has(kind.key) ? assets.kinds.favoriteOn : assets.kinds.favoriteOff"
                  :alt="favoriteKinds.has(kind.key) ? '已收藏' : '未收藏'"
                />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section v-else-if="currentPage === 'make'" class="page mobile-page make-page">
      <div
        class="page-scroll make-scroll"
        :style="{
          backgroundImage: `url('${assets.make.background}')`,
        }"
      >
        <div class="make-stage">
          <div class="make-header">
            <button class="make-process-button" type="button" @click="openScienceStage(0)">
              <img :src="assets.make.processButton" alt="制作过程" />
            </button>
            <h1>选择花灯</h1>
            <div class="make-header-spacer" />
          </div>

          <div class="make-name-switch">
            <button class="stage-arrow process-switch-button" type="button" @click="changeLantern(-1)">
              <img :src="assets.make.leftArrow" alt="上一个花灯" />
            </button>
            <img class="make-name-switch__title" :src="activeLantern.labelImage" :alt="activeLantern.name" />
            <button class="stage-arrow process-switch-button" type="button" @click="changeLantern(1)">
              <img :src="assets.make.rightArrow" alt="下一个花灯" />
            </button>
          </div>

          <div
            ref="makeCarouselRef"
            class="make-carousel"
            @pointerdown="onMakeCarouselPointerDown"
            @pointermove="onMakeCarouselPointerMove"
            @pointerup="finishMakeCarouselDrag($event.pointerId)"
            @pointercancel="finishMakeCarouselDrag($event.pointerId)"
          >
            <button
              v-for="(lantern, index) in lanternOptions"
              :key="lantern.key"
              class="make-slide"
              :class="{ 'make-slide--active': index === makeLanternIndex }"
              :style="getLanternSlideStyle(index)"
              type="button"
              @click="selectLantern(index)"
            >
              <img class="make-slide__image" :src="lantern.image" :alt="lantern.name" />
            </button>
          </div>

          <button class="make-start-button" type="button" @click="startMake">
            <img :src="assets.make.startButton" alt="开始制作" />
          </button>
        </div>
      </div>

      <nav class="bottom-nav" :style="bottomNavStyle">
        <button
          v-for="item in bottomNavItems"
          :key="item.key"
          class="bottom-nav__item"
          :class="{ 'bottom-nav__item--active': activeNav === item.key }"
          type="button"
          :aria-label="item.label"
          @click="handleNav(item.key)"
        >
          <img class="bottom-nav__icon" :src="getBottomNavIcon(item)" alt="" aria-hidden="true" />
        </button>
      </nav>
    </section>

    <section v-else-if="currentPage === 'scene'" class="page mobile-page">
      <div
        class="page-scroll scene-scroll"
        :style="{
          backgroundImage: `url('${assets.scene.background}')`,
        }"
      >
        <div class="scene-main">
          <div class="scene-main__topbar">
            <img class="scene-main__header-image" :src="assets.scene.title" alt="选择场景" />
            <button class="audio-toggle audio-toggle--scene" type="button" :aria-label="musicToggleAlt" @click="toggleMusicPlayback">
              <img :src="musicToggleIcon" :alt="musicToggleAlt" />
            </button>
          </div>

          <div class="scene-card-list">
            <button
              v-for="card in sceneCards"
              :key="card.key"
              class="scene-card"
              type="button"
              @click="openSceneCard(card.key)"
            >
              <img class="scene-card__image" :src="card.image" :alt="card.title" />
            </button>
          </div>
        </div>
      </div>

      <nav class="bottom-nav" :style="bottomNavStyle">
        <button
          v-for="item in bottomNavItems"
          :key="item.key"
          class="bottom-nav__item"
          :class="{ 'bottom-nav__item--active': activeNav === item.key }"
          type="button"
          :aria-label="item.label"
          @click="handleNav(item.key)"
        >
          <img class="bottom-nav__icon" :src="getBottomNavIcon(item)" alt="" aria-hidden="true" />
        </button>
      </nav>
    </section>

    <section v-else-if="currentPage === 'sceneFestival'" class="page mobile-page scene-festival-page">
      <div class="page-scroll scene-festival-scroll">
        <header class="scene-festival-header">
          <button class="scene-festival-header__back" type="button" @click="goToPage('scene')">
            <img :src="assets.shared.backButton" alt="返回场景页" />
          </button>
          <h1>元宵灯市</h1>
          <button class="scene-festival-header__audio audio-toggle audio-toggle--scene" type="button" :aria-label="musicToggleAlt" @click="toggleMusicPlayback">
            <img :src="musicToggleIcon" :alt="musicToggleAlt" />
          </button>
        </header>

        <div
          ref="sceneFestivalStageRef"
          class="scene-festival-stage"
          @pointerdown="onScenePointerDown"
          @pointermove="onScenePointerMove"
          @pointerup="finishSceneDrag($event.pointerId)"
          @pointercancel="finishSceneDrag($event.pointerId)"
        >
          <div class="scene-pan-track" :style="{ transform: `translateX(-${scenePanPercent}%)` }">
            <img class="scene-panorama scene-panorama--base" :src="assets.scene.festivalBackground" alt="元宵灯会背景" />
            <img class="scene-panorama scene-panorama--overlay" :src="assets.scene.festivalOverlay" alt="元宵灯会叠层" />
            <button
              class="scene-fish-hotspot"
              type="button"
              @pointerdown.stop
              @pointerup.stop
              @pointercancel.stop
              @click.stop="openFestivalFishPopup"
            >
              <img :src="assets.scene.festivalHotspot" alt="点击查看大良鱼灯" />
            </button>
          </div>
        </div>

        <transition name="scene-overlay">
          <div v-if="scenePopupOpen" class="scene-popup-mask" @click.self="closeFestivalFishPopup">
            <div class="scene-popup">
              <img class="scene-popup__panel" :src="assets.scene.festivalPopup" alt="大良鱼灯介绍" />
              <button class="scene-popup__close" type="button" @click="closeFestivalFishPopup">
                <img :src="assets.scene.festivalClose" alt="关闭弹窗" />
              </button>
            </div>
          </div>
        </transition>
      </div>
    </section>

    <section v-else-if="currentPage === 'community'" class="page mobile-page community-page">
      <div
        class="page-scroll community-scroll"
        :style="{
          backgroundImage: `url('${assets.community.mainBackground}')`,
        }"
      >
        <section class="community-hero">
          <button
            class="community-carousel"
            type="button"
            @click="activeCommunityActivity.id === 1 ? openCommunityDetail(1, 'community') : showNotice('活动详情页先接通了轮播图1')"
          >
            <img
              :src="activeCommunityActivity.image"
              :alt="activeCommunityActivity.title"
              decoding="async"
              fetchpriority="low"
            />
          </button>

          <div class="community-dots">
            <button
              v-for="(activity, index) in communityActivities"
              :key="activity.id"
              class="community-dots__item"
              :class="{ 'community-dots__item--active': index === communitySlideIndex }"
              type="button"
              :aria-label="`查看轮播图${index + 1}`"
              @click="setCommunitySlide(index)"
            />
          </div>

          <div class="community-entry-row">
            <button class="community-entry-card" type="button" @click="openCommunityPlaza">
              <img :src="assets.community.entryPlaza" alt="活动广场" decoding="async" />
            </button>
            <button
              class="community-entry-card"
              type="button"
              @click="showNotice('传承动态页我可以下一步继续帮你补')"
            >
              <img :src="assets.community.entryNews" alt="传承动态" decoding="async" />
            </button>
          </div>

          <div class="community-section-head">
            <img :src="assets.community.recommendTitle" alt="推荐作品" />
            <img :src="assets.community.rankTitle" alt="排行榜" />
          </div>

          <section class="community-waterfall">
            <article
              v-for="work in communityWorks"
              :key="work.id"
              class="community-waterfall__item"
            >
              <div class="community-waterfall__cover">
                <img :src="work.image" :alt="work.title" loading="lazy" decoding="async" fetchpriority="low" />
                <button
                  class="community-like-btn community-like-btn--overlay"
                  type="button"
                  :aria-label="isCommunityWorkFavorited(work.id) ? `取消收藏${work.title}` : `收藏${work.title}`"
                  @click="toggleCommunityWorkFavorite(work.id)"
                >
                  <img
                    :src="isCommunityWorkFavorited(work.id) ? assets.community.favoriteOn : assets.community.favoriteOff"
                    :alt="isCommunityWorkFavorited(work.id) ? '已收藏' : '未收藏'"
                  />
                </button>
              </div>
            </article>
          </section>
        </section>
      </div>

      <nav class="bottom-nav" :style="bottomNavStyle">
        <button
          v-for="item in bottomNavItems"
          :key="item.key"
          class="bottom-nav__item"
          :class="{ 'bottom-nav__item--active': activeNav === item.key }"
          type="button"
          :aria-label="item.label"
          @click="handleNav(item.key)"
        >
          <img class="bottom-nav__icon" :src="getBottomNavIcon(item)" alt="" aria-hidden="true" />
        </button>
      </nav>
    </section>

    <section v-else-if="currentPage === 'communityPlaza'" class="page mobile-page community-page">
      <div
        class="page-scroll community-inner-scroll"
        :style="{
          backgroundImage: `linear-gradient(rgba(251, 244, 222, 0.84), rgba(242, 221, 180, 0.92)), url('${assets.community.plazaBackground}')`,
        }"
      >
        <header class="community-header">
          <button class="community-back" type="button" @click="goToPage('community')">
            <img :src="assets.shared.backButton" alt="返回社区页" />
          </button>
          <h1>活动广场</h1>
          <span class="community-header__space" />
        </header>

        <div
          class="community-plaza-search"
          :class="{ 'community-plaza-search--active': communitySearchActive }"
          @click="focusCommunityPlazaSearch"
        >
          <img :src="assets.community.plazaSearchIcon" alt="" />
          <input
            ref="communityPlazaSearchRef"
            v-model="communitySearchQuery"
            class="community-plaza-search__input"
            type="text"
            placeholder="请输入想要搜索的内容"
            @focus="communitySearchFocused = true"
            @blur="communitySearchFocused = false"
          />
        </div>

        <section class="community-plaza-section">
          <template v-if="communitySearchQuery.trim()">
            <h2 class="community-plaza-section__heading">实时推荐</h2>
          </template>
          <template v-else>
            <img class="community-plaza-section__title" :src="assets.community.plazaHotTitle" alt="热门话题" />
          </template>
          <p v-if="communitySearchQuery.trim() && !communitySearchSuggestions.length" class="community-plaza-empty">
            没有找到相关关键词，试试输入“我的”“民俗”“纹样”等词。
          </p>
          <div class="community-topic-list">
            <button
              v-for="topic in communitySearchQuery.trim() ? communitySearchSuggestions : communityTopics"
              :key="topic"
              class="community-topic"
              type="button"
              @click="selectCommunitySearchSuggestion(topic)"
            >
              {{ topic }}
            </button>
          </div>
        </section>

        <section class="community-plaza-section">
          <img class="community-plaza-section__title" :src="assets.community.plazaAllTitle" alt="全部活动" />
          <div class="community-plaza-card-list">
            <button
              v-for="activity in communityActivities"
              :key="activity.id"
              class="community-plaza-card"
              type="button"
              @click="activity.id === 1 ? openCommunityDetail(1, 'communityPlaza') : showNotice('其余活动详情入口你后面可以继续补')"
            >
              <img :src="activity.image" :alt="activity.title" />
            </button>
          </div>
        </section>
      </div>
    </section>

    <section v-else-if="currentPage === 'communityDetail'" class="page mobile-page community-page">
      <div
        class="page-scroll community-inner-scroll community-detail-scroll"
        :style="{
          backgroundImage: `linear-gradient(rgba(251, 244, 222, 0.9), rgba(242, 221, 180, 0.95)), url('${assets.community.plazaBackground}')`,
        }"
      >
        <header class="community-header">
          <button class="community-back" type="button" @click="goBackFromCommunityDetail">
            <img :src="assets.shared.backButton" alt="返回上一页" />
          </button>
          <h1>活动详情</h1>
          <span class="community-header__space" />
        </header>

        <section class="community-detail-panel">
          <img class="community-detail-main-title" :src="assets.community.detailMainTitle" alt="元宵彩灯匠人赛" />
          <img class="community-detail-meta" :src="assets.community.detailMeta" alt="发布信息" />
          <img class="community-detail-hero" :src="assets.community.detailHero" alt="活动主图" />

          <div class="community-detail-block">
            <img class="community-detail-block__title" :src="assets.community.detailThemeTitle" alt="主题内容" />
            <img class="community-detail-block__body" :src="assets.community.detailThemeBody" alt="主题内容说明" />
          </div>

          <div class="community-detail-time">
            <img class="community-detail-time__title" :src="assets.community.detailTimeTitle" alt="活动时间" />
            <img class="community-detail-time__body" :src="assets.community.detailTimeBody" alt="活动时间内容" />
          </div>

          <div class="community-detail-block">
            <img class="community-detail-block__title" :src="assets.community.detailPrizeTitle" alt="专属奖励" />
            <img class="community-detail-block__body" :src="assets.community.detailPrizeBody" alt="专属奖励说明" />
          </div>

          <img class="community-detail-hero community-detail-hero--secondary" :src="assets.community.detailPrizeImage" alt="活动奖励示意" />

          <div class="community-detail-block">
            <img class="community-detail-block__title" :src="assets.community.detailJoinTitle" alt="参与方式" />
            <img class="community-detail-block__body" :src="assets.community.detailJoinBody" alt="参与方式说明" />
          </div>
        </section>
      </div>
    </section>

    <section v-else-if="currentPage === 'mine'" class="page mobile-page mine-page">
      <div
        class="page-scroll mine-scroll mine-scroll--with-nav"
        :style="{
          backgroundImage: `url('${assets.mine.background}')`,
        }"
      >
        <div class="mine-layout">
          <img class="mine-profile-image" :src="assets.mine.profile" alt="头像和昵称" />

          <button class="mine-honor-card" type="button" @click="openHonorWall">
            <img class="mine-honor-card__image" :src="assets.mine.honorCard" alt="荣誉成就" />
            <img class="mine-honor-card__entry" :src="assets.mine.honorEntry" alt="进入荣誉墙" />
          </button>

          <div class="mine-menu-card">
            <button class="mine-menu-item" type="button" @click="openFavorites">
              <img class="mine-menu-item__icon" :src="assets.mine.menuFavoriteIcon" alt="" aria-hidden="true" />
              <span class="mine-menu-item__label">我的收藏</span>
            </button>
            <button class="mine-menu-item" type="button" @click="showNotice('我的作品页入口先保留')">
              <img class="mine-menu-item__icon" :src="assets.mine.menuWorksIcon" alt="" aria-hidden="true" />
              <span class="mine-menu-item__label">我的作品</span>
            </button>
            <button class="mine-menu-item" type="button" @click="showNotice('个人资料页入口先保留')">
              <img class="mine-menu-item__icon" :src="assets.mine.menuProfileIcon" alt="" aria-hidden="true" />
              <span class="mine-menu-item__label">个人资料</span>
            </button>
            <button class="mine-menu-item" type="button" @click="showNotice('设置页入口先保留')">
              <img class="mine-menu-item__icon" :src="assets.mine.menuSettingsIcon" alt="" aria-hidden="true" />
              <span class="mine-menu-item__label">设置</span>
            </button>
            <button class="mine-menu-item mine-menu-item--last" type="button" @click="showNotice('意见反馈页入口先保留')">
              <img class="mine-menu-item__icon" :src="assets.mine.menuFeedbackIcon" alt="" aria-hidden="true" />
              <span class="mine-menu-item__label">意见反馈</span>
            </button>
          </div>
        </div>
      </div>

      <nav class="bottom-nav" :style="bottomNavStyle">
        <button
          v-for="item in bottomNavItems"
          :key="item.key"
          class="bottom-nav__item"
          :class="{ 'bottom-nav__item--active': activeNav === item.key }"
          type="button"
          :aria-label="item.label"
          @click="handleNav(item.key)"
        >
          <img class="bottom-nav__icon" :src="getBottomNavIcon(item)" alt="" aria-hidden="true" />
        </button>
      </nav>
    </section>

    <section v-else-if="currentPage === 'honorWall'" class="page mobile-page mine-page">
      <div class="page-scroll mine-scroll">
        <div class="mine-screen-wrap">
          <img class="mine-screen-image" :src="assets.mine.honorWallScreen" alt="荣誉墙页面" />

          <button class="mine-hotspot mine-hotspot--back" type="button" @click="goToPage('mine')">
            <img class="mine-hotspot__back-icon" :src="assets.shared.backButton" alt="返回我的页面" />
          </button>

          <button class="mine-hotspot mine-hotspot--honor-badge" type="button" @click="openHonorPopup">
            <span class="sr-only">查看一气呵成成就</span>
          </button>
        </div>

        <transition name="honor-overlay">
          <div v-if="honorPopupOpen" class="honor-popup-mask" @click.self="closeHonorPopup">
            <div class="honor-popup">
              <img class="honor-popup__panel" :src="assets.mine.honorPopup" alt="一气呵成成就内容" />
              <button class="honor-popup__close" type="button" @click="closeHonorPopup">
                <img :src="assets.mine.honorClose" alt="关闭弹窗" />
              </button>
            </div>
          </div>
        </transition>
      </div>
    </section>

    <section v-else-if="currentPage === 'favorites'" class="page mobile-page mine-page">
      <div class="page-scroll mine-scroll">
        <div class="mine-screen-wrap">
          <img class="mine-screen-image" :src="assets.mine.favoritesScreen" alt="我的收藏页面" />

          <button class="mine-hotspot mine-hotspot--back mine-hotspot--back-favorites" type="button" @click="goToPage('mine')">
            <img class="mine-hotspot__back-icon" :src="assets.shared.backButton" alt="返回我的页面" />
          </button>
        </div>
      </div>
    </section>

    <section v-else-if="currentPage === 'diy'" class="page mobile-page process-page">
      <div
        class="page-scroll process-scroll"
        :style="{
          backgroundImage: `url('${activeDiyStage.background}')`,
        }"
      >
        <template v-if="isDesignDiyStage">
          <div class="design-stage">
            <header class="design-stage__header">
              <button class="design-stage__back" type="button" @click="goToPage('make')">
                <img :src="assets.process.design.backButton" alt="返回制作页" />
              </button>

              <div class="design-stage__title-row">
                <span class="design-stage__title-spacer" aria-hidden="true" />

                <img class="design-stage__title" :src="assets.process.design.title" alt="设计" />

                <button class="design-stage__next process-switch-button" type="button" @click="openNextDiyStageFromDesign">
                  <img :src="assets.process.frame.rightArrow" alt="下一制作流程" />
                </button>
              </div>
            </header>

            <div class="design-stage__paper-frame">
              <div
                class="design-stage__paper"
                :style="designCanvasCursorStyle"
                :aria-label="`设计图纸，当前完成 ${Math.round(designRevealProgress * 100)}%`"
              >
                <img
                  class="design-stage__paper-image"
                  :src="assets.process.design.paperAfter"
                  alt="设计图纸绘画后"
                />
                <img
                  v-show="designBrushActive && designBrushVisible && !designCompleted"
                  class="design-stage__brush-preview"
                  :src="assets.process.design.brushCursor"
                  alt=""
                  aria-hidden="true"
                  :style="{
                    left: `${designBrushPreviewX}px`,
                    top: `${designBrushPreviewY}px`,
                  }"
                />
                <canvas
                  ref="designCanvasRef"
                  class="design-stage__paper-canvas"
                  @pointerenter="onDesignCanvasPointerEnter"
                  @pointerdown="onDesignCanvasPointerDown"
                  @pointermove="onDesignCanvasPointerMove"
                  @pointerup="onDesignCanvasPointerUp"
                  @pointercancel="onDesignCanvasPointerUp"
                  @pointerleave="onDesignCanvasPointerLeave"
                />
              </div>
            </div>

            <img class="design-stage__progress" :src="assets.process.design.progress" alt="25%进度条" />
            <p class="frame-stage__prompt design-stage__prompt-text">用笔画出彩灯稿</p>

            <button class="design-stage__brush" type="button" @click="toggleDesignBrush">
              <img
                :src="designBrushActive ? assets.process.design.brushActive : assets.process.design.brushIdle"
                :alt="designBrushActive ? '退出画笔模式' : '进入画笔模式'"
              />
            </button>
          </div>
        </template>

        <template v-else-if="isFrameBeforeDiyStage">
          <div ref="frameStageRef" class="frame-stage">
            <header class="frame-stage__header">
              <button class="frame-stage__back" type="button" @click="goToPage('make')">
                <img :src="assets.process.frame.backButton" alt="返回制作页" />
              </button>

              <div class="frame-stage__title-row">
                <button class="frame-stage__switch process-switch-button" type="button" @click="jumpDiy(0)">
                  <img :src="assets.process.frame.leftArrow" alt="返回设计页面" />
                </button>

                <img class="frame-stage__title" :src="assets.process.frame.title" alt="扎廊" />

                <button class="frame-stage__switch process-switch-button" type="button" @click="openFrameSuccessStage">
                  <img :src="assets.process.frame.rightArrow" alt="查看扎廊完成页" />
                </button>
              </div>
            </header>

            <div class="frame-stage__preview-wrap">
              <div ref="frameDropZoneRef" class="frame-stage__preview" :class="{ 'frame-stage__preview--filled': frameAllPiecesPlaced }">
                <img class="frame-stage__preview-base" :src="assets.process.frame.previewBefore" alt="扎廊完成前" />

                <img
                  v-for="piece in framePieceDefinitions"
                  v-show="framePiecePlaced[piece.key]"
                  :key="piece.key"
                  class="frame-stage__preview-piece"
                  :class="`frame-stage__preview-piece--${piece.key}`"
                  :src="piece.pieceImage"
                  :alt="`${piece.label}已拼入扎廊骨架`"
                  :style="piece.targetStyle"
                />
              </div>
            </div>

            <img class="frame-stage__progress" :src="assets.process.frame.progress" alt="50%进度条" />
            <p class="frame-stage__prompt">拼出彩灯的轮廓</p>

            <div class="frame-stage__tray">
              <button
                v-for="piece in framePieceDefinitions"
                :key="piece.key"
                class="frame-piece"
                :class="{ 'frame-piece--hidden': frameDraggingPiece === piece.key }"
                type="button"
                :disabled="framePiecePlaced[piece.key]"
                @pointerdown="onFramePiecePointerDown(piece.key, $event)"
              >
                <img :src="piece.buttonImage" :alt="piece.label" />
              </button>
            </div>

            <div
              v-if="frameDraggingPieceDefinition"
              class="frame-piece frame-piece--dragging"
              :style="{
                left: `${frameDragX}px`,
                top: `${frameDragY}px`,
                width: `${frameDragWidth}px`,
                height: `${frameDragHeight}px`,
              }"
            >
              <img :src="frameDraggingPieceDefinition.buttonImage" :alt="frameDraggingPieceDefinition.label" />
            </div>
          </div>
        </template>

        <template v-else-if="isFrameSuccessDiyStage">
          <div class="frame-success-stage">
            <header class="frame-success-stage__header">
              <button class="frame-success-stage__back" type="button" @click="goToPage('make')">
                <img :src="assets.process.frame.backButton" alt="返回制作页" />
              </button>

              <div class="frame-success-stage__title-row">
                <button class="frame-success-stage__switch process-switch-button" type="button" @click="goToFramePreviousStage">
                  <img :src="assets.process.frame.leftArrow" alt="查看上一项" />
                </button>

                <img class="frame-success-stage__title" :src="assets.process.frame.title" alt="扎廊" />

                <button class="frame-success-stage__switch process-switch-button" type="button" @click="goToFrameNextStep">
                  <img :src="assets.process.frame.rightArrow" alt="查看下一项" />
                </button>
              </div>
            </header>

            <div class="frame-success-stage__preview-wrap">
              <img class="frame-success-stage__preview" :src="assets.process.frame.previewAfter" alt="扎廊完成后" />
            </div>

            <img class="frame-success-stage__progress" :src="assets.process.frame.progress" alt="50%进度条" />

            <button class="frame-success-stage__next" type="button" @click="goToFrameNextStep">
              <img :src="assets.process.frame.nextStepButton" alt="进入扪衬步骤" />
            </button>
          </div>
        </template>

        <template v-else-if="isCoverInteractiveDiyStage">
          <div class="cover-stage">
            <header class="cover-stage__header">
              <button class="cover-stage__back" type="button" @click="goToPage('make')">
                <img :src="assets.process.cover.backButton" alt="返回制作页" />
              </button>

              <div class="cover-stage__title-row">
                <button class="cover-stage__switch process-switch-button" type="button" @click="goToCoverPreviousStage">
                  <img :src="assets.process.cover.leftArrow" alt="返回上一项" />
                </button>

                <img class="cover-stage__title" :src="assets.process.cover.title" alt="扪衬" />

                <button class="cover-stage__switch process-switch-button" type="button" @click="goToCoverNextStage">
                  <img :src="assets.process.cover.rightArrow" alt="查看下一项" />
                </button>
              </div>
            </header>

            <div class="cover-stage__figure-frame">
              <div
                class="cover-stage__figure"
                :style="coverCanvasCursorStyle"
                :aria-label="`扪衬步骤，当前浆糊进度 ${Math.round(coverGlueProgress * 100)}%，灯纸进度 ${Math.round(coverPaperProgress * 100)}%`"
              >
                <img class="cover-stage__figure-image" :src="coverActiveTargetImage" alt="扪衬步骤图案" />
                <img
                  v-if="coverTool && coverCursorVisible"
                  class="cover-stage__cursor"
                  :src="coverCursorImage"
                  alt=""
                  aria-hidden="true"
                  :style="{
                    left: `${coverCursorX}px`,
                    top: `${coverCursorY}px`,
                  }"
                />
                <canvas
                  ref="coverCanvasRef"
                  class="cover-stage__figure-canvas"
                  @pointerenter="onCoverCanvasPointerEnter"
                  @pointerdown="onCoverCanvasPointerDown"
                  @pointermove="onCoverCanvasPointerMove"
                  @pointerup="onCoverCanvasPointerUp"
                  @pointercancel="onCoverCanvasPointerUp"
                  @pointerleave="onCoverCanvasPointerLeave"
                />
              </div>
            </div>

            <img class="cover-stage__progress" :src="assets.process.cover.progress" alt="75%进度条" />
            <p class="cover-stage__prompt">涂上浆糊，贴上灯纸</p>

            <div class="cover-stage__tool-row">
              <button
                class="cover-stage__tool"
                :class="{ 'cover-stage__tool--active': coverTool === 'glue' }"
                type="button"
                :disabled="coverPhase !== 'glue'"
                @click="selectCoverTool('glue')"
              >
                <img :src="assets.process.cover.glueButton" alt="浆糊按键" />
              </button>

              <button
                class="cover-stage__tool"
                :class="{ 'cover-stage__tool--active': coverTool === 'paper' }"
                type="button"
                :disabled="coverPhase !== 'paper'"
                @click="selectCoverTool('paper')"
              >
                <img :src="assets.process.cover.paperButton" alt="灯纸按键" />
              </button>
            </div>
          </div>
        </template>

        <template v-else-if="isCoverPatternDiyStage">
          <div ref="coverPatternStageRef" class="cover-pattern-stage" @pointermove="onCoverPatternStagePointerMove">
            <header class="cover-pattern-stage__header">
              <button class="cover-pattern-stage__back" type="button" @click="goToPage('make')">
                <img :src="assets.process.coverPattern.backButton" alt="返回制作页" />
              </button>

              <div class="cover-pattern-stage__title-row">
                <button class="cover-pattern-stage__switch process-switch-button" type="button" @click="goToCoverPatternPreviousStage">
                  <img :src="assets.process.coverPattern.leftArrow" alt="返回上一项" />
                </button>

                <img class="cover-pattern-stage__title" :src="assets.process.coverPattern.title" alt="扪衬" />

                <button class="cover-pattern-stage__switch process-switch-button" type="button" @click="goToCoverPatternNextStage">
                  <img :src="assets.process.coverPattern.rightArrow" alt="查看下一项" />
                </button>
              </div>
            </header>

            <div class="cover-pattern-stage__figure-frame">
              <div
                ref="coverPatternDropZoneRef"
                class="cover-pattern-stage__figure"
                @pointerenter="onCoverPatternFigurePointerEnter"
                @pointerleave="onCoverPatternFigurePointerLeave"
                @pointerdown="onCoverPatternFigurePointerDown"
              >
                <img class="cover-pattern-stage__figure-base" :src="assets.process.coverPattern.patternFigure" alt="扪衬粘图案" />
                <img
                  v-if="coverPatternSidesPlaced.left"
                  class="cover-pattern-stage__figure-final cover-pattern-stage__figure-final--left"
                  :src="assets.process.coverPattern.finishedFigure"
                  alt=""
                  aria-hidden="true"
                />
                <img
                  v-if="coverPatternSidesPlaced.right"
                  class="cover-pattern-stage__figure-final cover-pattern-stage__figure-final--right"
                  :src="assets.process.coverPattern.finishedFigure"
                  alt=""
                  aria-hidden="true"
                />
              </div>
            </div>

            <img class="cover-pattern-stage__progress" :src="assets.process.coverPattern.progress" alt="75%进度条" />
            <p class="cover-pattern-stage__prompt">选择图案来粘贴上去</p>

            <div class="cover-pattern-stage__tray-mask">
              <div class="cover-pattern-stage__tray">
                <button
                  v-for="piece in coverPatternPieceDefinitions"
                  :key="piece.key"
                  class="cover-pattern-piece"
                  :class="{
                    'cover-pattern-piece--active': coverPatternSelectedPiece === piece.key,
                    'cover-pattern-piece--hidden': coverPatternDraggingPiece === piece.key,
                  }"
                  type="button"
                  :disabled="coverPatternPieceUsed[piece.key]"
                  @pointerdown="onCoverPatternPiecePointerDown(piece.key, $event)"
                  @click="selectCoverPatternPiece(piece.key)"
                >
                  <img :src="piece.buttonImage" :alt="piece.label" />
                </button>
              </div>
            </div>

            <img
              v-if="coverPatternSelectedPiece && coverPatternCursorVisible"
              class="cover-pattern-stage__cursor"
              :src="coverPatternCursorImage"
              alt=""
              aria-hidden="true"
              :style="{
                left: `${coverPatternCursorX}px`,
                top: `${coverPatternCursorY}px`,
              }"
            />

            <div
              v-if="coverPatternDraggingPiece"
              class="cover-pattern-piece cover-pattern-piece--dragging"
              :style="{
                left: `${coverPatternDragX}px`,
                top: `${coverPatternDragY}px`,
                width: `${coverPatternDragWidth}px`,
                height: `${coverPatternDragHeight}px`,
              }"
            >
              <img
                :src="coverPatternPieceDefinitions.find((piece) => piece.key === coverPatternDraggingPiece)?.buttonImage"
                :alt="coverPatternDraggingPiece"
              />
            </div>
          </div>
        </template>

        <template v-else-if="isCoverPatternSuccessDiyStage">
          <div class="cover-pattern-success-stage">
            <header class="cover-pattern-success-stage__header">
              <button class="cover-pattern-success-stage__back" type="button" @click="goToPage('make')">
                <img :src="assets.process.coverPattern.backButton" alt="返回制作页" />
              </button>

              <div class="cover-pattern-success-stage__title-row">
                <button class="cover-pattern-success-stage__switch process-switch-button" type="button" @click="goToCoverPatternPreviousStage">
                  <img :src="assets.process.coverPattern.leftArrow" alt="返回上一项" />
                </button>

                <img class="cover-pattern-success-stage__title" :src="assets.process.coverPattern.title" alt="扪衬" />

                <button class="cover-pattern-success-stage__switch process-switch-button" type="button" @click="goToCoverPatternNextStage">
                  <img :src="assets.process.coverPattern.rightArrow" alt="查看下一项" />
                </button>
              </div>
            </header>

            <div class="cover-pattern-success-stage__figure-wrap">
              <img class="cover-pattern-success-stage__figure" :src="assets.process.coverPattern.finishedFigure" alt="扪衬完成后" />
            </div>

            <img class="cover-pattern-success-stage__progress" :src="assets.process.coverPattern.progress" alt="75%进度条" />

            <button class="cover-pattern-success-stage__next" type="button" @click="goToCoverPatternNextStage">
              <img :src="assets.process.coverPattern.nextStepButton" alt="下一步" />
            </button>
          </div>
        </template>

        <template v-else-if="isAssembleInteractiveDiyStage">
          <div
            ref="assembleStageRef"
            class="assemble-stage"
            @pointermove="onAssembleStagePointerMove"
          >
            <header class="assemble-stage__header">
              <button class="assemble-stage__back" type="button" @click="goToPage('make')">
                <img :src="assets.process.assemble.backButton" alt="返回制作页" />
              </button>

              <div class="assemble-stage__title-row">
                <button class="assemble-stage__switch process-switch-button" type="button" @click="goToAssemblePreviousStage">
                  <img :src="assets.process.assemble.leftArrow" alt="返回上一项" />
                </button>

                <img class="assemble-stage__title" :src="assets.process.assemble.title" alt="装配" />

                <div class="assemble-stage__switch-spacer" aria-hidden="true" />
              </div>
            </header>

            <div class="assemble-stage__figure-frame">
              <div
                ref="assembleFigureRef"
                class="assemble-stage__figure"
                @pointerenter="onAssembleFigurePointerEnter"
                @pointerleave="onAssembleFigurePointerLeave"
                @pointerdown="onAssembleFigurePointerDown"
              >
                <img class="assemble-stage__figure-base" :src="assets.process.assemble.figureBefore" alt="装配完成前" />
                <img
                  v-if="assemblePlacedTargets.topLeft"
                  class="assemble-stage__figure-overlay assemble-stage__figure-overlay--top-left"
                  :src="assets.process.assemble.figureAfter"
                  alt=""
                  aria-hidden="true"
                />
                <img
                  v-if="assemblePlacedTargets.topRight"
                  class="assemble-stage__figure-overlay assemble-stage__figure-overlay--top-right"
                  :src="assets.process.assemble.figureAfter"
                  alt=""
                  aria-hidden="true"
                />
                <img
                  v-if="assemblePlacedTargets.bottomLeft"
                  class="assemble-stage__figure-overlay assemble-stage__figure-overlay--bottom-left"
                  :src="assets.process.assemble.figureAfter"
                  alt=""
                  aria-hidden="true"
                />
                <img
                  v-if="assemblePlacedTargets.bottomCenter"
                  class="assemble-stage__figure-overlay assemble-stage__figure-overlay--bottom-center"
                  :src="assets.process.assemble.figureAfter"
                  alt=""
                  aria-hidden="true"
                />
              </div>
            </div>

            <img class="assemble-stage__progress" :src="assets.process.assemble.progress" alt="100%进度条" />
            <p class="assemble-stage__prompt">把灯饰装配上去</p>

            <div class="assemble-stage__tray-mask">
              <div class="assemble-stage__tray">
                <button
                  v-for="piece in assemblePieceDefinitions"
                  :key="piece.key"
                  class="assemble-piece"
                  :class="{
                    'assemble-piece--active': assembleSelectedPiece === piece.key,
                    'assemble-piece--disabled': !assemblePieceAvailability[piece.key] && piece.key !== 'piece4',
                    'assemble-piece--hidden': assembleDraggingPiece === piece.key,
                  }"
                  type="button"
                  :disabled="!assemblePieceAvailability[piece.key] && piece.key !== 'piece4'"
                  @pointerdown="onAssemblePiecePointerDown(piece.key, $event)"
                  @click="selectAssemblePiece(piece.key)"
                >
                  <img :src="piece.buttonImage" :alt="piece.label" />
                </button>
              </div>
            </div>

            <img
              v-if="assembleSelectedPiece && assembleCursorVisible"
              class="assemble-stage__cursor"
              :src="assembleCursorImage"
              alt=""
              aria-hidden="true"
              :style="{
                left: `${assembleCursorX}px`,
                top: `${assembleCursorY}px`,
              }"
            />

            <div
              v-if="assembleDraggingPieceDefinition"
              class="assemble-piece assemble-piece--dragging"
              :style="{
                left: `${assembleDragX}px`,
                top: `${assembleDragY}px`,
                width: `${assembleDragWidth}px`,
                height: `${assembleDragHeight}px`,
              }"
            >
              <img :src="assembleDraggingPieceDefinition.buttonImage" :alt="assembleDraggingPieceDefinition.label" />
            </div>
          </div>
        </template>

        <template v-else-if="isAssembleSuccessDiyStage">
          <div class="assemble-success-stage">
            <header class="assemble-success-stage__header">
              <button class="assemble-success-stage__back" type="button" @click="goToPage('make')">
                <img :src="assets.process.assemble.backButton" alt="返回制作页" />
              </button>

              <div class="assemble-success-stage__title-row">
                <button class="assemble-success-stage__switch process-switch-button" type="button" @click="goToAssemblePreviousStage">
                  <img :src="assets.process.assemble.leftArrow" alt="返回上一项" />
                </button>

                <img class="assemble-success-stage__title" :src="assets.process.assemble.title" alt="装配" />

                <div class="assemble-success-stage__switch-spacer" aria-hidden="true" />
              </div>
            </header>

            <div class="assemble-success-stage__figure-wrap">
              <img class="assemble-success-stage__figure" :src="assets.process.assemble.figureAfter" alt="装配完成后" />
            </div>

            <img class="assemble-success-stage__progress" :src="assets.process.assemble.progress" alt="100%进度条" />

            <button class="assemble-success-stage__complete" type="button" @click="goToAssembleNextStage">
              <img :src="assets.process.assemble.completeButton" alt="完成" />
            </button>
          </div>
        </template>

        <template v-else-if="isDiySuccessStage">
          <div class="diy-success-stage">
            <button class="diy-success-stage__back" type="button" @click="goToPage('make')">
              <img :src="assets.process.success.backButton" alt="返回制作页" />
            </button>

            <div class="diy-success-stage__hero">
              <img
                class="diy-success-stage__background-element"
                :src="assets.process.success.backgroundElement"
                alt=""
                aria-hidden="true"
              />
              <img
                class="diy-success-stage__fireworks"
                :src="assets.process.success.fireworks"
                alt=""
                aria-hidden="true"
              />
              <img
                class="diy-success-stage__lantern"
                :src="assets.process.success.finalLantern"
                alt="制作完成的彩灯"
              />
            </div>

            <img class="diy-success-stage__title" :src="assets.process.success.title" alt="制作成功" />

            <div class="diy-success-stage__actions">
              <button class="diy-success-stage__action" type="button">
                <img :src="assets.process.success.saveButton" alt="保存" />
              </button>

              <button class="diy-success-stage__action" type="button">
                <img :src="assets.process.success.shareButton" alt="分享" />
              </button>
            </div>
          </div>
        </template>

        <template v-else>
          <header class="process-header process-header--minimal">
            <button class="image-icon-btn" type="button" @click="goToPage('make')">
              <img :src="assets.process.backButton" alt="返回制作页" />
            </button>
          </header>

          <div class="process-progress">
            <div class="process-progress__track">
              <div class="process-progress__value" :style="{ width: `${activeDiyStage.progress}%` }" />
            </div>
            <span>{{ activeDiyStage.progress }}%</span>
          </div>

          <div class="process-card">
            <img class="process-card__image" :src="activeDiyStage.preview" :alt="activeDiyStage.title" />
          </div>

          <div class="process-copy">
            <h2>{{ activeDiyStage.title }}</h2>
            <p>{{ activeDiyStage.subtitle }}</p>
          </div>

          <div class="diy-stage-pills">
            <button
              v-for="(stage, index) in diyStages"
              :key="stage.key"
              class="diy-stage-pill"
              :class="{ 'diy-stage-pill--active': index === diyStageIndex }"
              type="button"
              @click="jumpDiy(index)"
            >
              {{ index + 1 }}
            </button>
          </div>

          <div class="process-actions">
            <button class="secondary-btn" type="button" @click="goToPage('make')">返回制作页</button>
            <button class="primary-btn" type="button" @click="stepDiy(1)">
              {{ diyStageIndex === diyStages.length - 1 ? '再看一遍' : '下一流程' }}
            </button>
          </div>
        </template>
      </div>
    </section>

    <section v-else-if="currentPage === 'science'" class="page mobile-page process-page">
      <div
        class="page-scroll process-scroll process-scroll--science"
        :style="{
          backgroundImage: `url('${assets.make.background}')`,
        }"
      >
        <header class="process-header">
          <button class="image-icon-btn" type="button" @click="goToPage('make')">
            <img :src="assets.process.backButton" alt="返回制作页" />
          </button>

          <div class="science-title-copy">
            <h1>制作过程</h1>
          </div>

          <div class="header-space" />
        </header>

        <div
          v-if="scienceUsesTopCopy"
          class="science-copy-card science-copy-card--top"
          :class="`science-copy-card--${activeScienceStage.key}`"
        >
          <img :src="activeScienceStage.copy" :alt="`${activeScienceStage.title}说明`" />
        </div>

        <div class="science-card" :class="`science-card--${activeScienceStage.key}`">
          <img class="science-card__illustration" :src="activeScienceStage.illustration" :alt="activeScienceStage.title" />
          <img class="science-card__title-art" :src="activeScienceStage.titleArt" :alt="`${activeScienceStage.title}文字设计`" />
        </div>

        <div v-if="!scienceUsesTopCopy" class="science-copy-card" :class="`science-copy-card--${activeScienceStage.key}`">
          <img :src="activeScienceStage.copy" :alt="`${activeScienceStage.title}说明`" />
        </div>

        <div class="science-tabs-wrap">
          <img class="science-tabs-wrap__arc" :src="activeScienceStage.arcImage" alt="" aria-hidden="true" />
          <div class="science-tabs">
            <button
              v-for="(tab, index) in scienceTabButtons"
              :key="tab.key"
              class="science-tab"
              :class="[`science-tab--slot-${index + 1}`, { 'science-tab--active': index === scienceStageIndex }]"
              type="button"
              @click="scienceStageIndex = index"
            >
              <img :src="tab.image" :alt="tab.title" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <transition name="fade">
      <div v-if="notice" class="notice">{{ notice }}</div>
    </transition>
  </div>
</template>
