import { initPlatformPage, updateAndroidDownloadLinks } from "./shared/platform-page";

export const initHomePage = () => {
  initPlatformPage();
  void updateAndroidDownloadLinks();
};
