const appleImageModules = import.meta.glob<{ default: ImageMetadata }>("../assets/Apple/**/*.webp", {
  eager: true,
});

const androidImageModules = import.meta.glob<{ default: ImageMetadata }>("../assets/Android/**/*.webp", {
  eager: true,
});

export const getAppleImage = (path: string) => {
  const imageModule = appleImageModules[`../assets/Apple/${path}`];

  if (!imageModule) {
    throw new Error(`Missing Apple image asset: ${path}`);
  }

  return imageModule.default;
};

export const getAndroidImage = (path: string) => {
  const imageModule = androidImageModules[`../assets/Android/${path}`];

  if (!imageModule) {
    throw new Error(`Missing Android image asset: ${path}`);
  }

  return imageModule.default;
};

export const appIconImage = getAppleImage("AppIcon.webp");
export const familyImage = getAppleImage("Family.webp");
export const iphoneHeroImage = getAppleImage("iPhone/1.webp");
export const androidPhoneHeroImage = getAndroidImage("Phone/01_overview.webp");
export const androidTabletHeroImage = getAndroidImage("Tablet/01_overview.webp");
