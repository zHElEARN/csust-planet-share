import type { ImageMetadata } from "astro";
import { getImage } from "./assets";
import { appStoreUrl, testFlightUrl, type LinkListItem } from "./site";

export const pageTitle = "云岭星球 | 课表、成绩、电量与校园日常";
export const pageDescription = "云岭星球官方下载页，原生支持 iPhone、iPad、Mac 与 Android 手机、平板。";

export const featuresPageTitle = "功能一览 | 云岭星球";
export const featuresPageDescription = "浏览云岭星球在 iPhone、iPhone Duo、iPad、Mac 以及 Android 手机与平板上的完整界面与功能。";

export const featureHighlights = [
  {
    title: "课表与日程",
    description: "一周课程以色彩清晰区分，并将课程与作业自动汇入每日时间线。",
  },
  {
    title: "灵动岛与实时更新",
    description: "原生支持 iOS 实时活动与 Android Live Updates，上课进度与教室锁屏即见。",
  },
  {
    title: "成绩与绩点分析",
    description: "GPA、单科成绩构成与学期走势直观呈现，每份努力随时可查。",
  },
  {
    title: "学习通作业同步",
    description: "自动同步学习通待办作业与截止倒计时，重要提交不再错过。",
  },
  {
    title: "宿舍电量与空教室",
    description: "实时电费余量与耗电趋势预测，支持按周次与节次精准筛选空教室。",
  },
  {
    title: "桌面小组件与校园工具",
    description: "主屏小组件、考试安排与校园地图，常用校园信息触手可及。",
  },
] as const;

export type FeaturePlatformId = "iphone" | "iphone-duo" | "ipad" | "mac" | "android-phone" | "android-tablet";

export type FeaturePlatformOption = {
  id: FeaturePlatformId;
  ecosystem: "apple" | "android";
  layoutMode: "compact" | "wide";
  label: string;
  widths: number[];
  sizes: string;
};

export type FeatureSlide = {
  title: string;
  description: string;
  images: Partial<Record<FeaturePlatformId, ImageMetadata>>;
};

export const featurePlatforms: readonly FeaturePlatformOption[] = [
  {
    id: "iphone",
    ecosystem: "apple",
    layoutMode: "compact",
    label: "iPhone",
    widths: [360, 540, 720, 960],
    sizes: "(min-width: 1024px) 300px, (min-width: 640px) 280px, 68vw",
  },
  {
    id: "iphone-duo",
    ecosystem: "apple",
    layoutMode: "wide",
    label: "iPhone Duo",
    widths: [480, 768, 1080, 1440],
    sizes: "(min-width: 1024px) 620px, (min-width: 640px) 480px, 84vw",
  },
  {
    id: "ipad",
    ecosystem: "apple",
    layoutMode: "wide",
    label: "iPad",
    widths: [480, 768, 1080, 1440],
    sizes: "(min-width: 1024px) 680px, (min-width: 640px) 520px, 84vw",
  },
  {
    id: "mac",
    ecosystem: "apple",
    layoutMode: "wide",
    label: "Mac",
    widths: [480, 768, 1080, 1440],
    sizes: "(min-width: 1024px) 760px, (min-width: 640px) 560px, 86vw",
  },
  {
    id: "android-phone",
    ecosystem: "android",
    layoutMode: "compact",
    label: "Android 手机",
    widths: [360, 540, 720, 960],
    sizes: "(min-width: 1024px) 300px, (min-width: 640px) 280px, 68vw",
  },
  {
    id: "android-tablet",
    ecosystem: "android",
    layoutMode: "wide",
    label: "Android 平板",
    widths: [480, 768, 1080, 1440],
    sizes: "(min-width: 1024px) 680px, (min-width: 640px) 520px, 84vw",
  },
];

export const featureSlides: readonly FeatureSlide[] = [
  {
    title: "概览",
    description: "课表、成绩、电量与作业，校园日常打开即见。",
    images: {
      iphone: getImage("Apple/iPhone/1.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/1.webp"),
      ipad: getImage("Apple/iPad/1.webp"),
      mac: getImage("Apple/Mac/1.webp"),
      "android-phone": getImage("Android/Phone/01_overview.webp"),
      "android-tablet": getImage("Android/Tablet/01_overview.webp"),
    },
  },
  {
    title: "灵动岛与实时活动",
    description: "上课地点与下课倒计时，无需解锁，随时可见。",
    images: {
      iphone: getImage("Apple/iPhone/2_1.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/2_1.webp"),
    },
  },
  {
    title: "实时更新",
    description: "支持 Android Live Updates，上课进度与教室信息锁屏即见。",
    images: {
      "android-phone": getImage("Android/Phone/11_live_update_lockscreen.webp"),
    },
  },
  {
    title: "我的课表",
    description: "一周课程以色彩区分，时间地点一目了然。",
    images: {
      iphone: getImage("Apple/iPhone/3.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/3.webp"),
      ipad: getImage("Apple/iPad/2.webp"),
      mac: getImage("Apple/Mac/2.webp"),
      "android-phone": getImage("Android/Phone/02_course_schedule.webp"),
      "android-tablet": getImage("Android/Tablet/02_course_schedule.webp"),
    },
  },
  {
    title: "日程",
    description: "课程与作业汇入时间线，每天安排心里有数。",
    images: {
      iphone: getImage("Apple/iPhone/4.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/4.webp"),
      ipad: getImage("Apple/iPad/3.webp"),
      mac: getImage("Apple/Mac/3.webp"),
      "android-phone": getImage("Android/Phone/03_schedule.webp"),
      "android-tablet": getImage("Android/Tablet/03_schedule.webp"),
    },
  },
  {
    title: "桌面小组件",
    description: "多样小组件自由搭配，常用信息尽在主屏。",
    images: {
      iphone: getImage("Apple/iPhone/5.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/5.webp"),
      ipad: getImage("Apple/iPad/4.webp"),
      mac: getImage("Apple/Mac/4.webp"),
    },
  },
  {
    title: "成绩查询",
    description: "GPA 与各科明细清晰归档，每份努力随时可查。",
    images: {
      iphone: getImage("Apple/iPhone/6.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/6.webp"),
      ipad: getImage("Apple/iPad/5.webp"),
      mac: getImage("Apple/Mac/5.webp"),
      "android-phone": getImage("Android/Phone/04_grade_query.webp"),
      "android-tablet": getImage("Android/Tablet/04_grade_query.webp"),
    },
  },
  {
    title: "成绩构成",
    description: "平时、期中与期末占比，分数构成直观呈现。",
    images: {
      iphone: getImage("Apple/iPhone/7.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/7.webp"),
      ipad: getImage("Apple/iPad/6.webp"),
      mac: getImage("Apple/Mac/6.webp"),
      "android-phone": getImage("Android/Phone/05_grade_detail.webp"),
      "android-tablet": getImage("Android/Tablet/05_grade_detail.webp"),
    },
  },
  {
    title: "成绩分析",
    description: "课程总览、学期 GPA 走势与绩点分布一目了然。",
    images: {
      "android-phone": getImage("Android/Phone/06_grade_analysis.webp"),
      "android-tablet": getImage("Android/Tablet/06_grade_analysis.webp"),
    },
  },
  {
    title: "学习通作业",
    description: "学习通作业自动同步，截止时间不再错过。",
    images: {
      iphone: getImage("Apple/iPhone/8.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/8.webp"),
      ipad: getImage("Apple/iPad/7.webp"),
      mac: getImage("Apple/Mac/7.webp"),
      "android-phone": getImage("Android/Phone/07_chaoxing_assignments.webp"),
      "android-tablet": getImage("Android/Tablet/07_chaoxing_assignments.webp"),
    },
  },
  {
    title: "考试安排",
    description: "考场、时间与倒计时有序排列，从容赴考。",
    images: {
      iphone: getImage("Apple/iPhone/9.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/9.webp"),
      ipad: getImage("Apple/iPad/8.webp"),
      mac: getImage("Apple/Mac/8.webp"),
      "android-phone": getImage("Android/Phone/08_exam_schedule.webp"),
      "android-tablet": getImage("Android/Tablet/08_exam_schedule.webp"),
    },
  },
  {
    title: "空教室查询",
    description: "按周次与节次精准筛选，空余教室一搜即得。",
    images: {
      iphone: getImage("Apple/iPhone/10.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/10.webp"),
      ipad: getImage("Apple/iPad/9.webp"),
      mac: getImage("Apple/Mac/9.webp"),
      "android-phone": getImage("Android/Phone/09_classrooms.webp"),
      "android-tablet": getImage("Android/Tablet/09_classrooms.webp"),
    },
  },
  {
    title: "宿舍电量",
    description: "实时余量与用电趋势，电量不足提前预知。",
    images: {
      iphone: getImage("Apple/iPhone/11.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/11.webp"),
      ipad: getImage("Apple/iPad/11.webp"),
      mac: getImage("Apple/Mac/11.webp"),
      "android-phone": getImage("Android/Phone/10_electricity_detail.webp"),
      "android-tablet": getImage("Android/Tablet/10_electricity_detail.webp"),
    },
  },
  {
    title: "校园地图",
    description: "教学楼、宿舍与食堂，搜索即达轻松导航。",
    images: {
      iphone: getImage("Apple/iPhone/12.webp"),
      "iphone-duo": getImage("Apple/iPhone Duo/12.webp"),
      ipad: getImage("Apple/iPad/10.webp"),
      mac: getImage("Apple/Mac/10.webp"),
    },
  },
];

export const installOptions: readonly LinkListItem[] = [
  {
    title: "Android APK",
    description: "下载最新版 Android 安装包，原生适配手机与平板。",
    href: "#",
    ctaLabel: "下载 Android APK",
    androidDownload: true,
  },
  {
    title: "App Store",
    description: "Apple 正式版，支持 iPhone、iPad 与 Mac 安装及自动更新。",
    href: appStoreUrl,
    ctaLabel: "前往 App Store",
  },
  {
    title: "TestFlight",
    description: "Apple 测试版，提前体验正在开发的新功能与修复。",
    href: testFlightUrl,
    ctaLabel: "加入 TestFlight",
  },
];

export const sourceProjects: readonly LinkListItem[] = [
  {
    title: "CSUSTPlanet",
    description: "iOS、iPadOS 与 macOS 原生客户端",
    href: "https://github.com/zHElEARN/CSUSTPlanet",
  },
  {
    title: "CSUSTPlanet-Android",
    description: "Android 原生客户端",
    href: "https://github.com/zHElEARN/CSUSTPlanet-Android",
  },
  {
    title: "go-planet-backend",
    description: "配套后端服务",
    href: "https://github.com/zHElEARN/go-csust-planet",
  },
  {
    title: "CSUSTKit",
    description: "Swift 校园教务、电量与网络课程数据工具库",
    href: "https://github.com/zHElEARN/CSUSTKit",
  },
  {
    title: "csustkit-rs",
    description: "Rust 校园教务、电量与网络课程数据工具库",
    href: "https://github.com/zHElEARN/csustkit-rs",
  },
  {
    title: "csust-planet-share",
    description: "官网与下载分享页",
    href: "https://github.com/zHElEARN/csust-planet-share",
  },
];
