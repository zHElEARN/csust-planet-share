export const initFeatureShowcase = () => {
  const section = document.querySelector<HTMLElement>("[data-feature-gallery]");
  if (!section) return;

  const tracks = Array.from(section.querySelectorAll<HTMLElement>("[data-gallery-track]"));
  const tabButtons = section.querySelectorAll<HTMLButtonElement>("[data-gallery-platform-btn]");
  const prevButton = section.querySelector<HTMLButtonElement>("[data-gallery-prev]")!;
  const nextButton = section.querySelector<HTMLButtonElement>("[data-gallery-next]")!;

  let activeTrack = tracks[0];

  const syncButtons = () => {
    const maxScrollLeft = Math.max(0, activeTrack.scrollWidth - activeTrack.clientWidth);
    prevButton.disabled = activeTrack.scrollLeft <= 2;
    nextButton.disabled = maxScrollLeft <= 2 || activeTrack.scrollLeft >= maxScrollLeft - 2;
  };

  const selectPlatform = (platformId: string, scrollTabIntoView = false) => {
    const nextTrack = tracks.find((track) => track.dataset.platform === platformId)!;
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

  prevButton.addEventListener("click", () => scrollByPage(-1));
  nextButton.addEventListener("click", () => scrollByPage(1));
  tracks.forEach((track) => track.addEventListener("scroll", syncButtons, { passive: true }));

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const platformId = button.dataset.platform!;
      if (platformId !== activeTrack.dataset.platform) {
        selectPlatform(platformId);
      }
    });
  });

  const ecosystem = document.documentElement.dataset.ecosystem;
  const initialTrack = tracks.find((track) => track.dataset.ecosystem === ecosystem) ?? tracks[0];
  selectPlatform(initialTrack.dataset.platform!, true);

  section.dataset.galleryReady = "true";
  window.addEventListener("resize", syncButtons, { passive: true });
};
