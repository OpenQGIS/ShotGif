(function () {
  const THEME_KEY = "shotgif_site_theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    root.dataset.theme = theme === "dark" ? "dark" : "light";
  }

  // Initialize theme from storage or OS preference
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    }
  } catch {
    // ignore storage failures
  }

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore
      }
    });
  }

  // Adapt primary CTA label & direct download URL to visitor OS
  const primaryBtn = document.getElementById("primary-download-btn");
  const primaryLabel = document.getElementById("primary-download-label");
  if (primaryBtn && primaryLabel) {
    const ua = navigator.userAgent || "";
    if (/Mac OS X|Macintosh/i.test(ua)) {
      primaryLabel.textContent = "下载 macOS 版 v0.3.0 (.dmg)";
      primaryBtn.setAttribute(
        "href",
        "https://github.com/OpenQGIS/ShotGif/releases/download/v0.3.0/ShotGif_0.3.0_aarch64.dmg"
      );
    } else if (/Windows/i.test(ua)) {
      primaryLabel.textContent = "下载 Windows 版 v0.3.0 (.exe)";
      primaryBtn.setAttribute(
        "href",
        "https://github.com/OpenQGIS/ShotGif/releases/download/v0.3.0/ShotGif_0.3.0_x64-setup.exe"
      );
    }
  }

  // Screenshot lightbox preview
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".zoomable").forEach(function (img) {
    img.addEventListener("click", function () {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = img.getAttribute("src") || "";
      lightboxImg.alt = img.getAttribute("alt") || "";
      lightboxCaption.textContent = img.getAttribute("data-caption") || img.getAttribute("alt") || "";
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();
