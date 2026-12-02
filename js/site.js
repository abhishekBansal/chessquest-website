(() => {
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (menuToggle && nav) {
    const setMenuOpen = (open) => {
      nav.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.classList.toggle("menu-open", open);
    };

    menuToggle.addEventListener("click", () => {
      setMenuOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 780 && nav.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  // Hero video playback toggle with reduced-motion respect
  const heroVideo = document.querySelector("[data-hero-video]");
  const videoToggle = document.querySelector("[data-video-toggle]");
  if (heroVideo && videoToggle) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const syncVideoButton = () => {
      const paused = heroVideo.paused;
      videoToggle.textContent = paused ? "Play preview" : "Pause preview";
      videoToggle.setAttribute("aria-pressed", String(paused));
    };

    if (reducedMotion) {
      heroVideo.pause();
    } else {
      heroVideo.play().catch(() => {
        syncVideoButton();
      });
    }
    syncVideoButton();

    videoToggle.addEventListener("click", () => {
      if (heroVideo.paused) {
        heroVideo.play().then(syncVideoButton).catch(syncVideoButton);
      } else {
        heroVideo.pause();
        syncVideoButton();
      }
    });
  }

  // Tablet screenshot viewer
  const viewer = document.querySelector("[data-viewer]");
  if (viewer) {
    const webpSource = viewer.querySelector("[data-viewer-webp]");
    const imgEl = viewer.querySelector("[data-viewer-img]");
    const titleEl = viewer.querySelector("[data-viewer-title]");
    const descEl = viewer.querySelector("[data-viewer-desc]");
    const thumbs = Array.from(viewer.querySelectorAll("[data-thumb]"));
    const prevBtn = viewer.querySelector("[data-viewer-prev]");
    const nextBtn = viewer.querySelector("[data-viewer-next]");

    let activeIndex = Math.max(
      0,
      thumbs.findIndex((btn) => btn.getAttribute("aria-selected") === "true")
    );

    const showSlide = (index) => {
      if (!thumbs.length) return;
      activeIndex = (index + thumbs.length) % thumbs.length;
      const btn = thumbs[activeIndex];
      const base = btn.dataset.shot;
      const title = btn.dataset.title || "";
      const desc = btn.dataset.desc || "";
      const alt = btn.dataset.alt || title;

      if (webpSource && base) {
        webpSource.srcset = `assets/screenshots/${base}.webp`;
      }
      if (imgEl && base) {
        imgEl.src = `assets/screenshots/${base}.png`;
        imgEl.alt = alt;
      }
      if (titleEl) {
        titleEl.textContent = title;
      }
      if (descEl) {
        descEl.textContent = desc;
      }

      thumbs.forEach((item, idx) => {
        item.setAttribute("aria-selected", String(idx === activeIndex));
      });
    };

    thumbs.forEach((btn, idx) => {
      btn.addEventListener("click", () => showSlide(idx));
      btn.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          const next = (idx + 1) % thumbs.length;
          showSlide(next);
          thumbs[next].focus();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          const prev = (idx - 1 + thumbs.length) % thumbs.length;
          showSlide(prev);
          thumbs[prev].focus();
        }
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => showSlide(activeIndex - 1));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => showSlide(activeIndex + 1));
    }
  }
})();
