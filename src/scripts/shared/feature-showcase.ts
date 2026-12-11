const initSingleGallery = (section: HTMLElement) => {
  const tracks = Array.from(section.querySelectorAll<HTMLElement>("[data-gallery-track]"));
  const platformButtons = Array.from(section.querySelectorAll<HTMLButtonElement>("[data-gallery-platform-btn]"));
  const prevButton = section.querySelector<HTMLButtonElement>("[data-gallery-prev]");
  const nextButton = section.querySelector<HTMLButtonElement>("[data-gallery-next]");

  if (tracks.length === 0) {
    return;
  }

  let activeTrack = tracks.find((track) => !track.hidden) ?? tracks[0];

  const syncButtons = () => {
    const maxScrollLeft = Math.max(0, activeTrack.scrollWidth - activeTrack.clientWidth);
    if (prevButton) {
      prevButton.disabled = activeTrack.scrollLeft <= 2;
    }
    if (nextButton) {
      nextButton.disabled = maxScrollLeft <= 2 || activeTrack.scrollLeft >= maxScrollLeft - 2;
    }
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

  platformButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextTrack = tracks.find((track) => track.dataset.platform === button.dataset.platform);
      if (!nextTrack || nextTrack === activeTrack) {
        return;
      }

      activeTrack.hidden = true;
      nextTrack.hidden = false;
      activeTrack = nextTrack;

      platformButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn === button));
      });

      syncButtons();
    });
  });

  window.addEventListener("resize", syncButtons, { passive: true });
  syncButtons();
};

export const initFeatureShowcases = () => {
  document.querySelectorAll<HTMLElement>("[data-feature-gallery]").forEach(initSingleGallery);
};
