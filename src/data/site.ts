import { appIconImage } from "./assets";

export type PageSection = {
  label: string;
  href: string;
};

export type LinkListItem = {
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  androidDownload?: boolean;
};

export type FooterLinkGroup = {
  title: string;
  links: readonly {
    label: string;
    href: string;
    external?: boolean;
    androidDownload?: boolean;
  }[];
};

export const appStoreUrl = "https://apps.apple.com/zh/app/%E9%95%BF%E7%90%86%E6%98%9F%E7%90%83/id6748840801";
export const testFlightUrl = "https://testflight.apple.com/join/xMbzN8aU";
export const feedbackUrl = "https://my.feishu.cn/share/base/form/shrcnmYT0Hn0MEWoV11cnfi7zHg";

export const installOptionsSectionId = "install-options";
export const sourceCodeSectionId = "source-code";

export const homeNavSections: readonly PageSection[] = [
  { label: "概览", href: "#home" },
  { label: "功能一览", href: "/features" },
  { label: "开源", href: `#${sourceCodeSectionId}` },
];

export const subpageNavSections: readonly PageSection[] = [
  { label: "概览", href: "/" },
  { label: "功能一览", href: "/features" },
  { label: "开源", href: `/#${sourceCodeSectionId}` },
];

export const footerBrand = {
  iconSrc: appIconImage,
  iconAlt: "云岭星球 App Icon",
  title: "云岭星球",
  description: "云岭星球为社区开发项目，并非长沙理工大学官方产品。长沙理工大学相关校名、校徽与标识权利归长沙理工大学所有。",
  copyright: "© 2024-2026 CreaMakers",
  icp: {
    label: "湘ICP备2024091230号-2",
    href: "https://beian.miit.gov.cn/",
  },
} as const;

export const footerLinkGroups: readonly FooterLinkGroup[] = [
  {
    title: "下载",
    links: [
      { label: "Android 下载", href: "#", androidDownload: true },
      { label: "App Store", href: appStoreUrl, external: true },
      { label: "TestFlight", href: testFlightUrl, external: true },
    ],
  },
  {
    title: "社区与支持",
    links: [
      { label: "支持与反馈", href: "/support" },
      { label: "意见反馈", href: feedbackUrl, external: true },
      { label: "QQ 交流群", href: "mqqapi://card/show_pslcard?src_type=internal&version=1&uin=125010161&key=&card_type=group&source=external" },
    ],
  },
  {
    title: "关于",
    links: [
      { label: "功能一览", href: "/features" },
      { label: "用户协议", href: "/user-agreement" },
    ],
  },
];
