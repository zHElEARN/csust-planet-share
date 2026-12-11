import { getAppleImage } from "./assets";
import { sharedSourceProjects, type FeaturePlatformOption, type FeatureSlideItem, type InstallOption, type PageSection } from "./shared";

export const pageTitle = "云岭星球 | iOS";
export const pageDescription = "云岭星球：课表、成绩、电量与校园日常";

export const appStoreUrl = "https://apps.apple.com/zh/app/%E9%95%BF%E7%90%86%E6%98%9F%E7%90%83/id6748840801";
export const testFlightUrl = "https://testflight.apple.com/join/xMbzN8aU";

export const heroSectionId = "ios-home";
export const featureShowcaseSectionId = "ios-feature-showcase";
export const installOptionsSectionId = "install-options";
export const sourceCodeSectionId = "source-code";

export const pageSections = [
  { id: heroSectionId, label: "概览" },
  { id: featureShowcaseSectionId, label: "功能" },
  { id: installOptionsSectionId, label: "下载" },
  { id: sourceCodeSectionId, label: "开源" },
] satisfies ReadonlyArray<PageSection>;

export type FeaturePlatformId = "iphone" | "iphone-duo" | "ipad" | "mac";

export const featurePlatforms: readonly FeaturePlatformOption<FeaturePlatformId>[] = [
  {
    id: "iphone",
    label: "iPhone",
    mobileLabel: "iPhone",
    widths: [360, 540, 720, 960],
    sizes: "(min-width: 1024px) 300px, (min-width: 640px) 280px, 68vw",
  },
  {
    id: "iphone-duo",
    label: "iPhone Duo",
    mobileLabel: "Duo",
    widths: [480, 768, 1080, 1440],
    sizes: "(min-width: 1024px) 620px, (min-width: 640px) 480px, 84vw",
  },
  {
    id: "ipad",
    label: "iPad",
    mobileLabel: "iPad",
    widths: [480, 768, 1080, 1440],
    sizes: "(min-width: 1024px) 680px, (min-width: 640px) 520px, 84vw",
  },
  {
    id: "mac",
    label: "Mac",
    mobileLabel: "Mac",
    widths: [480, 768, 1080, 1440],
    sizes: "(min-width: 1024px) 760px, (min-width: 640px) 560px, 86vw",
  },
];

export type FeatureSlide = FeatureSlideItem<FeaturePlatformId>;

export const featureSlides: readonly FeatureSlide[] = [
  {
    title: "概览",
    description: "课表、成绩、电量与作业，校园日常打开即见。",
    images: {
      iphone: getAppleImage("iPhone/1.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/1.webp"),
      ipad: getAppleImage("iPad/1.webp"),
      mac: getAppleImage("Mac/1.webp"),
    },
  },
  {
    title: "灵动岛与实时活动",
    description: "上课地点与下课倒计时，无需解锁，随时可见。",
    images: {
      iphone: getAppleImage("iPhone/2_1.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/2_1.webp"),
    },
  },
  {
    title: "我的课表",
    description: "一周课程以色彩区分，时间地点一目了然。",
    images: {
      iphone: getAppleImage("iPhone/3.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/3.webp"),
      ipad: getAppleImage("iPad/2.webp"),
      mac: getAppleImage("Mac/2.webp"),
    },
  },
  {
    title: "日程",
    description: "课程与作业汇入时间线，每天安排心里有数。",
    images: {
      iphone: getAppleImage("iPhone/4.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/4.webp"),
      ipad: getAppleImage("iPad/3.webp"),
      mac: getAppleImage("Mac/3.webp"),
    },
  },
  {
    title: "桌面小组件",
    description: "多样小组件自由搭配，常用信息尽在主屏。",
    images: {
      iphone: getAppleImage("iPhone/5.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/5.webp"),
      ipad: getAppleImage("iPad/4.webp"),
      mac: getAppleImage("Mac/4.webp"),
    },
  },
  {
    title: "成绩查询",
    description: "GPA 与各科明细清晰归档，每份努力随时可查。",
    images: {
      iphone: getAppleImage("iPhone/6.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/6.webp"),
      ipad: getAppleImage("iPad/5.webp"),
      mac: getAppleImage("Mac/5.webp"),
    },
  },
  {
    title: "成绩构成",
    description: "平时、期中与期末占比，分数构成直观呈现。",
    images: {
      iphone: getAppleImage("iPhone/7.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/7.webp"),
      ipad: getAppleImage("iPad/6.webp"),
      mac: getAppleImage("Mac/6.webp"),
    },
  },
  {
    title: "学习通作业",
    description: "学习通作业自动同步，截止时间不再错过。",
    images: {
      iphone: getAppleImage("iPhone/8.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/8.webp"),
      ipad: getAppleImage("iPad/7.webp"),
      mac: getAppleImage("Mac/7.webp"),
    },
  },
  {
    title: "考试安排",
    description: "考场、时间与倒计时有序排列，从容赴考。",
    images: {
      iphone: getAppleImage("iPhone/9.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/9.webp"),
      ipad: getAppleImage("iPad/8.webp"),
      mac: getAppleImage("Mac/8.webp"),
    },
  },
  {
    title: "空教室查询",
    description: "按周次与节次精准筛选，空余教室一搜即得。",
    images: {
      iphone: getAppleImage("iPhone/10.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/10.webp"),
      ipad: getAppleImage("iPad/9.webp"),
      mac: getAppleImage("Mac/9.webp"),
    },
  },
  {
    title: "宿舍电量",
    description: "实时余量与用电趋势，电量不足提前预知。",
    images: {
      iphone: getAppleImage("iPhone/11.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/11.webp"),
      ipad: getAppleImage("iPad/11.webp"),
      mac: getAppleImage("Mac/11.webp"),
    },
  },
  {
    title: "校园地图",
    description: "教学楼、宿舍与食堂，搜索即达轻松导航。",
    images: {
      iphone: getAppleImage("iPhone/12.webp"),
      "iphone-duo": getAppleImage("iPhone Duo/12.webp"),
      ipad: getAppleImage("iPad/10.webp"),
      mac: getAppleImage("Mac/10.webp"),
    },
  },
];

export const installOptions = [
  {
    title: "App Store",
    description: "正式版，支持 iPhone、iPad 与 Mac 安装及自动更新。",
    href: appStoreUrl,
    ctaLabel: "前往 App Store",
    icon: "appstore",
    external: true,
  },
  {
    title: "TestFlight",
    description: "测试版，提前体验正在开发的新功能与修复。",
    href: testFlightUrl,
    ctaLabel: "加入 TestFlight",
    icon: "testflight",
    external: true,
  },
] satisfies ReadonlyArray<InstallOption>;

export const sourceProjects = sharedSourceProjects;
