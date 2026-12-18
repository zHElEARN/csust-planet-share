# csust-planet-share

这是 [云岭星球](https://planet.zhelearn.com) 的配套官网与下载分享页项目，基于 Astro 和 Tailwind CSS 开发，提供响应式产品介绍页面及多端下载引导。

## 本地构建

本项目需要配合 [go-csust-planet](https://github.com/zHElEARN/go-csust-planet) 提供的后端接口使用。

1. 克隆项目

   ```bash
   git clone https://github.com/zHElEARN/csust-planet-share.git
   cd csust-planet-share
   ```

2. 安装依赖

   本项目推荐使用 pnpm 管理依赖：

   ```bash
   pnpm install
   ```

3. 配置环境变量

   复制 `.env.template` 并根据实际部署环境填写配置：

   ```bash
   cp .env.template .env
   ```

   主要配置项如下：

   - `PUBLIC_SITE_URL`：站点公开访问地址，用于生成 canonical、Open Graph 与 Twitter Card 中的绝对 URL。生产环境请填写正式域名，例如 `https://planet.example.com`。
   - `PUBLIC_API_PREFIX`：后端接口地址前缀，需要指向配套的 `go-csust-planet` 服务。

4. 运行项目

   启动本地开发服务器：

   ```bash
   pnpm dev
   ```

   或者先构建并在本地预览静态网页：

   ```bash
   pnpm build && pnpm preview
   ```

5. 构建与图片优化

   可以运行以下命令对 Apple 或 Android 设备截图等图片进行自动化处理与裁剪：

   ```bash
   pnpm run images:apple:optimize
   pnpm run images:android:optimize
   ```

   最终打包用于生产环境的静态文件，产物将生成在 `dist` 目录下：

   ```bash
   pnpm build
   ```

## 部署

作为静态网站项目，你可以通过任何静态网页托管服务进行直接部署。只需将 `pnpm build` 命令执行后生成的 `dist` 目录进行发布即可。

## 相关项目

| 仓库 | 说明 |
| --- | --- |
| [CSUSTPlanet](https://github.com/zHElEARN/CSUSTPlanet) | 云岭星球 iOS、iPadOS 与 macOS 客户端 |
| [CSUSTPlanet-Android](https://github.com/zHElEARN/CSUSTPlanet-Android) | 云岭星球 Android 客户端 |
| [CSUSTKit](https://github.com/zHElEARN/CSUSTKit) | 长沙理工大学校园服务 Swift 库 |
| [csustkit-rs](https://github.com/zHElEARN/csustkit-rs) | 长沙理工大学校园服务 Rust 库 |
| [go-csust-planet](https://github.com/zHElEARN/go-csust-planet) | 云岭星球配套后端服务与管理后台 |
| [csust-planet-share](https://github.com/zHElEARN/csust-planet-share) | 云岭星球官网与多端下载分享页 |

## 贡献

欢迎为 csust-planet-share 做出贡献，你可以 Fork 本仓库，完成修改后提交 Pull Request。

如果你在使用过程中遇到问题或有改进建议，也欢迎提交 Issue。

## 许可证

本项目采用 [MIT License](LICENSE) 开源。

---

_免责声明: 本项目仅供学习与技术研究使用，请勿用于任何非法用途。在使用过程中请遵守学校相关网络安全规定。_
