import { initFeatureShowcases } from "./shared/feature-showcase";
import { initPlatformPage, updateAndroidDownloadLinks } from "./shared/platform-page";

export const initFeaturesPage = () => {
  initPlatformPage();
  initFeatureShowcases();
  void updateAndroidDownloadLinks();
};
