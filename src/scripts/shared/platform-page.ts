const ANDROID_APP_VERSIONS_API_PREFIX = import.meta.env.PUBLIC_API_PREFIX;

export const updateAndroidDownloadLinks = async () => {
  if (!ANDROID_APP_VERSIONS_API_PREFIX) return;

  try {
    const response = await fetch(`${ANDROID_APP_VERSIONS_API_PREFIX}/config/app-versions?platform=android`);
    if (!response.ok) return;

    const appVersions = (await response.json()) as { downloadUrl?: string }[];
    const downloadUrl = appVersions[0]?.downloadUrl?.trim();
    if (!downloadUrl) return;

    document.querySelectorAll<HTMLAnchorElement>('[data-android-download-link="true"]').forEach((link) => {
      link.href = downloadUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  } catch {
    // Keep the existing fallback link when the request fails.
  }
};

export const initPlatformPage = () => {
  const topbarShell = document.querySelector<HTMLElement>("[data-topbar-shell]");
  const topbarNavPanel = document.querySelector<HTMLElement>("[data-topbar-nav-panel]");
  const topbarMenuToggle = document.querySelector<HTMLButtonElement>("[data-topbar-menu-toggle]");

  if (!topbarShell || !topbarNavPanel || !topbarMenuToggle) return;

  const topbarOpenIcon = topbarMenuToggle.querySelector<HTMLElement>('[data-topbar-menu-icon="open"]');
  const topbarCloseIcon = topbarMenuToggle.querySelector<HTMLElement>('[data-topbar-menu-icon="close"]');
  const desktopMediaQuery = window.matchMedia("(min-width: 768px)");

  const setExpanded = (expanded: boolean) => {
    const isExpanded = expanded && !desktopMediaQuery.matches;
    topbarNavPanel.hidden = !isExpanded;
    topbarMenuToggle.setAttribute("aria-expanded", String(isExpanded));
    topbarMenuToggle.setAttribute("aria-label", isExpanded ? "收起导航菜单" : "展开导航菜单");
    topbarOpenIcon?.classList.toggle("hidden", isExpanded);
    topbarCloseIcon?.classList.toggle("hidden", !isExpanded);
  };

  topbarMenuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    setExpanded(topbarNavPanel.hidden);
  });

  document.querySelectorAll("[data-topbar-menu-link]").forEach((link) => {
    link.addEventListener("click", () => setExpanded(false));
  });

  document.addEventListener("click", (event) => {
    if (!topbarNavPanel.hidden && !topbarShell.contains(event.target as Node)) {
      setExpanded(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setExpanded(false);
  });

  desktopMediaQuery.addEventListener("change", () => setExpanded(false));
};
