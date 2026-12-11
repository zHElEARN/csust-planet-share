import { sharedSourceProjects, type InstallOption, type PageSection } from "./shared";

export const pageTitle = "云岭星球 | Android";
export const pageDescription = "云岭星球：课表、成绩、电量与校园日常";

export const heroSectionId = "android-home";
export const installOptionsSectionId = "install-options";
export const sourceCodeSectionId = "source-code";

export const pageSections = [
  { id: heroSectionId, label: "概览" },
  { id: installOptionsSectionId, label: "下载" },
  { id: sourceCodeSectionId, label: "开源" },
] satisfies ReadonlyArray<PageSection>;

export const createInstallOptions = (apkUrl: string): InstallOption[] => [
  {
    title: "Android APK",
    description: "下载最新版 APK 安装包，直接完成安装。",
    href: apkUrl,
    ctaLabel: "下载 Android APK",
    icon: "android",
  },
];

export const sourceProjects = sharedSourceProjects;
