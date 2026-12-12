const initSingleGallery = (section: HTMLElement) => {
  const tracks = Array.from(section.querySelectorAll<HTMLElement>("[data-gallery-track]"));
  const tabButtons = Array.from(section.querySelectorAll<HTMLButtonElement>("[data-gallery-platform-btn]"));
  const prevButton = section.querySelector<HTMLButtonElement>("[data-gallery-prev]");
  const nextButton = section.querySelector<HTMLButtonElement>("[data-gallery-next]");

  if (tracks.length === 0) {
    return;
  }

  let activeTrack = tracks[0];

  const syncButtons = () => {
    const maxScrollLeft = Math.max(0, activeTrack.scrollWidth - activeTrack.clientWidth);
    if (prevButton) {
      prevButton.disabled = activeTrack.scrollLeft <= 2;
    }
    if (nextButton) {
      nextButton.disabled = maxScrollLeft <= 2 || activeTrack.scrollLeft >= maxScrollLeft - 2;
    }
  };

  const selectPlatform = (platformId: string, scrollTabIntoView = false) => {
    const nextTrack = tracks.find((track) => track.dataset.platform === platformId);
    if (!nextTrack) {
      return;
    }

    tracks.forEach((track) => {
      track.hidden = track !== nextTrack;
    });
    activeTrack = nextTrack;

    tabButtons.forEach((btn) => {
      const isSelected = btn.dataset.platform === platformId;
      btn.setAttribute("aria-selected", String(isSelected));
      if (isSelected && scrollTabIntoView) {
        btn.scrollIntoView({ inline: "nearest", block: "nearest" });
      }
    });

    syncButtons();
  };

  const scrollByPage = (direction: -1 | 1) => {
    const step = Math.max(260, Math.round(activeTrack.clientWidth * 0.8));
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    activeTrack.scrollBy({ left: direction * step, behavior });
  };

  prevButton?.addEventListener("click", () => scrollByPage(-1));
  nextButton?.addEventListener("click", () => scrollByPage(1));

  tracks.forEach((track) => {
    track.addEventListener(
      "scroll",
      () => {
        if (track === activeTrack) {
          syncButtons();
        }
      },
      { passive: true },
    );
  });

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const platformId = button.dataset.platform;
      if (platformId && platformId !== activeTrack.dataset.platform) {
        selectPlatform(platformId);
      }
    });
  });

  const ecosystem = document.documentElement.dataset.ecosystem || "apple";
  const initialPlatform = tracks.find((track) => track.dataset.ecosystem === ecosystem)?.dataset.platform ?? tracks[0].dataset.platform;

  if (initialPlatform) {
    selectPlatform(initialPlatform, true);
  }

  section.dataset.galleryReady = "true";
  window.addEventListener("resize", syncButtons, { passive: true });
};

export const initFeatureShowcases = () => {
  document.querySelectorAll<HTMLElement>("[data-feature-gallery]").forEach(initSingleGallery);
};
