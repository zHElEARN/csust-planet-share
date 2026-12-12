export type LinkListItem = {
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  androidDownload?: boolean;
};

type FooterLinkGroup = {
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
