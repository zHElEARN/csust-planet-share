import { appStoreUrl, testFlightUrl, type LinkListItem } from "./site";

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
