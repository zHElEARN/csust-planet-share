import type { ImageMetadata } from "astro";

const imageModules = import.meta.glob<{ default: ImageMetadata }>("../assets/**/*.webp", { eager: true });

export const getImage = (path: string) => {
  const imageModule = imageModules[`../assets/${path}`];
  if (!imageModule) {
    throw new Error(`Missing image asset: ${path}`);
  }
  return imageModule.default;
};

export const appIconImage = getImage("Apple/AppIcon.webp");
export const familyImage = getImage("Apple/Family.webp");
export const iphoneHeroImage = getImage("Apple/iPhone/1.webp");
export const androidPhoneHeroImage = getImage("Android/Phone/01_overview.webp");
export const androidTabletHeroImage = getImage("Android/Tablet/01_overview.webp");
