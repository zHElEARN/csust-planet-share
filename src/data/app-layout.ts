import { appIconImage } from "./assets";

export type AppLayoutLink = {
  label: string;
  href: string;
  external?: boolean;
  androidDownload?: boolean;
};

export type FooterLinkGroup = {
  title: string;
  links: readonly AppLayoutLink[];
};

export const defaultLayoutTitle = "云岭星球";
export const defaultLayoutDescription = "云岭星球官方页面";

export const footerBrand = {
  eyebrow: "版权声明",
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
      { label: "App Store", href: "https://apps.apple.com/zh/app/%E9%95%BF%E7%90%86%E6%98%9F%E7%90%83/id6748840801", external: true },
      { label: "TestFlight", href: "https://testflight.apple.com/join/xMbzN8aU", external: true },
    ],
  },
  {
    title: "社区与支持",
    links: [
      { label: "支持与反馈", href: "/support" },
      { label: "意见反馈", href: "https://my.feishu.cn/share/base/form/shrcnmYT0Hn0MEWoV11cnfi7zHg", external: true },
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
