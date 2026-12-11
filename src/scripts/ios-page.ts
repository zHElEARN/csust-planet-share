import { initFeatureShowcases } from "./shared/feature-showcase";
import { initPlatformPage } from "./shared/platform-page";

export const initIosPage = () => {
  initPlatformPage();
  initFeatureShowcases();
};
