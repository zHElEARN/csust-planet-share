import type { ImageMetadata } from "astro";

export type EcosystemId = "apple" | "android";

export type PageSection = {
  label: string;
  href: string;
};

export type FeatureHighlight = {
  title: string;
  description: string;
};

export type InstallOption = {
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  androidDownload?: boolean;
};

export type SourceProject = {
  title: string;
  description: string;
  href: string;
};

export const sharedSourceProjects = [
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
] satisfies ReadonlyArray<SourceProject>;

export type FeaturePlatformOption<T extends string = string> = {
  id: T;
  ecosystem: EcosystemId;
  layoutMode: "compact" | "wide";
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
