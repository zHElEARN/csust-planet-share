import type { ImageMetadata } from "astro";

export type PageSection = {
  id: string;
  label: string;
};

export type InstallOptionIcon = "appstore" | "testflight" | "android";

export type InstallOption = {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: InstallOptionIcon;
  external?: boolean;
};

export type SourceProjectIcon = "client" | "backend" | "sdk" | "web";

export type SourceProject = {
  title: string;
  description: string;
  href: string;
  icon: SourceProjectIcon;
};

export const sharedSourceProjects = [
  {
    title: "CSUSTPlanet",
    description: "iOS、iPadOS 与 macOS 原生客户端",
    href: "https://github.com/zHElEARN/CSUSTPlanet",
    icon: "client",
  },
  {
    title: "CSUSTPlanet-Android",
    description: "Android 原生客户端",
    href: "https://github.com/zHElEARN/CSUSTPlanet-Android",
    icon: "client",
  },
  {
    title: "go-planet-backend",
    description: "配套后端服务",
    href: "https://github.com/zHElEARN/go-csust-planet",
    icon: "backend",
  },
  {
    title: "CSUSTKit",
    description: "Swift 校园教务、电量与网络课程数据工具库",
    href: "https://github.com/zHElEARN/CSUSTKit",
    icon: "sdk",
  },
  {
    title: "csustkit-rs",
    description: "Rust 校园教务、电量与网络课程数据工具库",
    href: "https://github.com/zHElEARN/csustkit-rs",
    icon: "sdk",
  },
  {
    title: "csust-planet-share",
    description: "官网与下载分享页",
    href: "https://github.com/zHElEARN/csust-planet-share",
    icon: "web",
  },
] satisfies ReadonlyArray<SourceProject>;

export type SourceOrganization = {
  name: string;
  href: string;
};

export type PlatformKind = "ios" | "android";

export type FeaturePlatformOption<T extends string = string> = {
  id: T;
  label: string;
  mobileLabel?: string;
  widths: number[];
  sizes: string;
};

export type FeatureSlideItem<T extends string = string> = {
  title: string;
  description: string;
  images: Partial<Record<T, ImageMetadata>>;
};
