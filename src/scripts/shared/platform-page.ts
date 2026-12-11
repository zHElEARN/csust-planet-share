export const initPlatformPage = () => {
  const topbarShell = document.querySelector<HTMLElement>("[data-topbar-shell]");
  const topbarNavPanel = document.querySelector<HTMLElement>("[data-topbar-nav-panel]");
  const topbarMenuToggle = document.querySelector<HTMLButtonElement>("[data-topbar-menu-toggle]");
  const topbarMenuLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-topbar-menu-link]"));

  if (!(topbarShell instanceof HTMLElement) || !(topbarNavPanel instanceof HTMLElement) || !(topbarMenuToggle instanceof HTMLButtonElement)) {
    return;
  }

  const topbarOpenIcon = topbarMenuToggle.querySelector<HTMLElement>('[data-topbar-menu-icon="open"]');
  const topbarCloseIcon = topbarMenuToggle.querySelector<HTMLElement>('[data-topbar-menu-icon="close"]');
  const desktopMediaQuery = window.matchMedia("(min-width: 768px)");

  const setExpanded = (expanded: boolean) => {
    const isExpanded = expanded && !desktopMediaQuery.matches;
    topbarShell.dataset.topbarExpanded = String(isExpanded);
    topbarNavPanel.hidden = !isExpanded;
    topbarMenuToggle.setAttribute("aria-expanded", String(isExpanded));
    topbarMenuToggle.setAttribute("aria-label", isExpanded ? "收起导航菜单" : "展开导航菜单");
    topbarOpenIcon?.classList.toggle("hidden", isExpanded);
    topbarCloseIcon?.classList.toggle("hidden", !isExpanded);
  };

  setExpanded(false);

  topbarMenuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    setExpanded(topbarNavPanel.hidden);
  });

  topbarMenuLinks.forEach((link) => {
    link.addEventListener("click", () => setExpanded(false));
  });

  document.addEventListener("click", (event) => {
    if (!topbarNavPanel.hidden && event.target instanceof Node && !topbarShell.contains(event.target)) {
      setExpanded(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setExpanded(false);
    }
  });

  desktopMediaQuery.addEventListener?.("change", () => setExpanded(false));
};
