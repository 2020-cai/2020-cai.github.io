(function () {
  "use strict";

  const data = window.SITE_DATA;
  const PAGES = [
    { id: "home", label: "Home" },
    { id: "research", label: "Research" },
    { id: "publications", label: "Publications" },
    { id: "news", label: "News" },
    { id: "gallery", label: "Gallery" }
  ];

  const ICONS = {
    location:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5C7.3 1.5 3.5 5.3 3.5 10c0 5.8 7.3 11.7 8.1 12.3a.65.65 0 0 0 .8 0c.8-.6 8.1-6.5 8.1-12.3 0-4.7-3.8-8.5-8.5-8.5z" fill="#e05a47"/><circle cx="12" cy="9.8" r="3.4" fill="#ffffff"/><circle cx="12" cy="9.8" r="1.4" fill="#c0392b"/></svg>',
    institution:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L2 7.5V9.5H22V7.5L12 2Z" fill="#1b4f8a"/><rect x="3.5" y="18.5" width="17" height="2.2" rx="0.8" fill="#1b4f8a"/><rect x="2" y="20.7" width="20" height="1.8" rx="0.8" fill="#0f3561"/><rect x="5" y="10.5" width="2.2" height="7.4" rx="0.5" fill="#4a86c8"/><rect x="9.1" y="10.5" width="2.2" height="7.4" rx="0.5" fill="#4a86c8"/><rect x="13.2" y="10.5" width="2.2" height="7.4" rx="0.5" fill="#4a86c8"/><rect x="17.3" y="10.5" width="2.2" height="7.4" rx="0.5" fill="#4a86c8"/><circle cx="12" cy="6.2" r="1.15" fill="#a8d0ff"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2.6" fill="#2a9d8f"/><path d="M2.6 6.2L11.2 12.6a1.35 1.35 0 0 0 1.6 0l8.6-6.4" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.6 18.2L8.4 12.8M21.4 18.2L15.6 12.8" fill="none" stroke="#a6e3db" stroke-width="1.35" stroke-linecap="round"/></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M12 1.6L0.6 10.4 5.9 14.5A6.9 6.9 0 0 1 12 10.5V1.6z"/><path fill="#356AC3" d="M12 1.6L23.4 10.4 18.1 14.5A6.9 6.9 0 0 0 12 10.5V1.6z"/><circle cx="12" cy="16.3" r="6.2" fill="#A0C3FF"/><path fill="#76A7FA" d="M12 10.1a6.2 6.2 0 0 1 0 12.4V10.1z"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#A6CE39"/><path fill="#ffffff" d="M7.85 5.8a.88.88 0 1 1 0 1.76.88.88 0 0 1 0-1.76zM7.18 8.55h1.34v9.05H7.18V8.55zm3.26 0h3.56c3.38 0 4.86 2.4 4.86 4.53s-1.82 4.52-4.84 4.52h-3.58V8.55zm1.34 1.2v6.65h2.07c2.94 0 3.62-2.22 3.62-3.32 0-1.82-1.16-3.33-3.69-3.33h-2.0z"/></svg>',
    researchgate:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="0.5" y="0.5" width="23" height="23" rx="5" fill="#00CCBB"/><path fill="#ffffff" fill-rule="evenodd" d="M5.4 9.0h4.75c1.75 0 2.95.88 2.95 2.45 0 1.24-.74 2.08-1.92 2.38l2.18 3.68c.26.44.52.66.96.69v.72h-2.1c-.46 0-.78-.2-1.06-.7l-1.95-3.56H7.95v3.18c0 .25.14.36.44.36h.58v.72H5.4v-.72h.56c.3 0 .44-.11.44-.36V10.1c0-.25-.14-.36-.44-.36H5.4V9.0zm2.55 1.15v3.52h1.8c1.1 0 1.72-.62 1.72-1.76 0-1.15-.62-1.76-1.72-1.76h-1.8z"/><path fill="#ffffff" d="M17.25 4.45c.72 0 1.32.22 1.74.56l-.48.72c-.34-.26-.74-.42-1.22-.42-1.02 0-1.68.76-1.68 1.98 0 1.24.64 2.0 1.68 2.0.52 0 .92-.16 1.18-.4V7.78h-1.26v-.82h2.24v2.38c-.48.5-1.26.86-2.22.86-1.66 0-2.78-1.14-2.78-2.92 0-1.78 1.14-2.83 2.8-2.83z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" class="github-mark" fill="currentColor" aria-hidden="true"><path d="M12 .8C5.65.8.5 5.95.5 12.3c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.0-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a10.9 10.9 0 0 1 2.88-.39c.98 0 1.96.13 2.88.39 2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.13 0 1.54-.01 2.78-.01 3.15 0 .31.21.67.79.55 4.57-1.52 7.85-5.83 7.85-10.91C23.5 5.95 18.35.8 12 .8z"/></svg>',
    link:
      '<svg viewBox="0 0 640 512" fill="currentColor" aria-hidden="true"><path d="M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z"/></svg>',
    sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    themeNight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.2 3.2a6.4 6.4 0 0 0 8.6 8.6 8.8 8.8 0 1 1-8.6-8.6Z" fill="currentColor" fill-opacity="0.16"/><path d="M18.6 3.4v2.8M17.2 4.8h2.8" stroke-width="1.6"/></svg>',
    themeSpring:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g fill="currentColor" fill-opacity="0.18"><path d="M12 10.3C9.5 7.7 9.7 4.2 11.3 3.3L12 4.4l.7-1.1c1.6.9 1.8 4.4-.7 7z"/><path d="M12 10.3C9.5 7.7 9.7 4.2 11.3 3.3L12 4.4l.7-1.1c1.6.9 1.8 4.4-.7 7z" transform="rotate(72 12 12)"/><path d="M12 10.3C9.5 7.7 9.7 4.2 11.3 3.3L12 4.4l.7-1.1c1.6.9 1.8 4.4-.7 7z" transform="rotate(144 12 12)"/><path d="M12 10.3C9.5 7.7 9.7 4.2 11.3 3.3L12 4.4l.7-1.1c1.6.9 1.8 4.4-.7 7z" transform="rotate(216 12 12)"/><path d="M12 10.3C9.5 7.7 9.7 4.2 11.3 3.3L12 4.4l.7-1.1c1.6.9 1.8 4.4-.7 7z" transform="rotate(288 12 12)"/></g><circle cx="12" cy="12" r="1.45" fill="currentColor" stroke="none"/></svg>',
    themeSummer:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.1" fill="currentColor" fill-opacity="0.18"/><path d="M12 2.4v2.1m0 15v2.1M5.2 5.2l1.5 1.5m10.6 10.6 1.5 1.5M2.4 12h2.1m15 0h2.1M5.2 18.8l1.5-1.5m10.6-10.6 1.5-1.5"/></svg>',
    themeAutumn:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l2 4.2 3.7-1.2-1.1 3.7 4.1 1.2-3 2.7 1.3 2.6-4.4-.6-.6 2.7h-4l-.6-2.7-4.4.6 1.3-2.6-3-2.7 4.1-1.2-1.1-3.7 3.7 1.2L12 2.5z" fill="currentColor" fill-opacity="0.18"/><path d="M12 15.2v6.3"/></svg>',
    themeWinter:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5v19M3.8 7.25l16.4 9.5M20.2 7.25l-16.4 9.5"/><path d="M9.6 4.7L12 6.8l2.4-2.1M9.6 19.3L12 17.2l2.4 2.1M5.3 10.7L7.5 9.4 7.1 7M18.7 13.3l-2.2 1.3.4 2.4M18.7 10.7l-2.2-1.3.4-2.4M5.3 13.3l2.2 1.3-.4 2.4"/></svg>'
  };

  const THEMES = [
    { id: "dark", short: "Night", label: "Starry Night · Aurora", icon: "themeNight" },
    { id: "spring", short: "Spring", label: "Spring · Sakura Blossom", icon: "themeSpring" },
    { id: "summer", short: "Summer", label: "Summer · Azure Breeze", icon: "themeSummer" },
    { id: "autumn", short: "Autumn", label: "Autumn · Golden Maple", icon: "themeAutumn" },
    { id: "winter", short: "Winter", label: "Winter · Alpine Snow", icon: "themeWinter" }
  ];

  const state = {
    page: "home",
    pubQuery: "",
    pubYear: "All",
    pubType: "All",
    openPubDrawer: {}, // { [pubId]: 'abstract' | 'bibtex' | null }
    newsCategory: "All",
    galleryCategory: "All",
    lightboxIndex: -1
  };

  /* Utilities */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightAuthor(authorsStr) {
    let safe = escapeHtml(authorsStr);
    const names = data.profile.authorHighlightNames || (data.profile.authorHighlightName ? [data.profile.authorHighlightName] : []);
    names.forEach((n) => {
      const target = escapeHtml(n);
      if (target) safe = safe.replaceAll(target, `<strong>${target}</strong>`);
    });
    return safe;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("visible"), 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (_) {
      showToast("Copy failed — please copy manually");
    }
    document.body.removeChild(ta);
  }

  /* Five-Scene Theme System (Default: Aurora Starry Night + Four Seasons) */
  const THEME_STORAGE_KEY = "academic-site-theme-v3";

  function renderThemeSwitcher() {
    const container = document.getElementById("theme-switcher");
    if (!container) return;
    container.innerHTML = THEMES.map(
      (t) => `
        <button
          type="button"
          class="theme-opt-btn"
          role="radio"
          aria-checked="false"
          data-theme-opt="${t.id}"
          data-tooltip="${escapeHtml(t.short)}"
          aria-label="${escapeHtml(t.label)}"
          title="${escapeHtml(t.label)}"
        >${ICONS[t.icon]}<span class="theme-opt-label">${escapeHtml(t.label)}</span></button>`
    ).join("");

    /* Mobile: a single toggle button opens the five themes as a dropdown */
    let toggle = document.getElementById("theme-toggle");
    if (!toggle) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.id = "theme-toggle";
      toggle.className = "icon-btn theme-toggle";
      toggle.setAttribute("aria-haspopup", "true");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", "theme-switcher");
      container.parentNode.insertBefore(toggle, container);
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        setThemeMenu(!container.classList.contains("open"));
      });
      document.addEventListener("click", (e) => {
        if (!container.contains(e.target) && e.target !== toggle) setThemeMenu(false);
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setThemeMenu(false);
      });
    }

    container.querySelectorAll("[data-theme-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTheme = btn.getAttribute("data-theme-opt");
        if (nextTheme !== document.documentElement.getAttribute("data-theme")) {
          applyTheme(nextTheme, true);
        }
        setThemeMenu(false);
      });
    });
  }

  function setThemeMenu(open) {
    const container = document.getElementById("theme-switcher");
    const toggle = document.getElementById("theme-toggle");
    if (!container || !toggle) return;
    container.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function initTheme() {
    renderThemeSwitcher();
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    const valid = THEMES.some((t) => t.id === saved) ? saved : "dark";
    applyTheme(valid, false);
  }

  function applyTheme(theme, notify = false) {
    const meta = THEMES.find((t) => t.id === theme) || THEMES[0];
    document.documentElement.setAttribute("data-theme", meta.id);
    localStorage.setItem(THEME_STORAGE_KEY, meta.id);

    document.querySelectorAll("[data-theme-opt]").forEach((btn) => {
      const isActive = btn.getAttribute("data-theme-opt") === meta.id;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-checked", isActive ? "true" : "false");
    });

    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.innerHTML = ICONS[meta.icon];
      toggle.setAttribute("aria-label", `Theme: ${meta.label} (change theme)`);
      toggle.title = meta.label;
    }

    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme: meta.id } }));
    if (notify) {
      showToast(`Theme: ${meta.label}`);
    }
  }

  /* Header & Sidebar */
  function renderChrome() {
    document.title = data.profile.siteTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", data.profile.metaDescription);

    const brandText = document.getElementById("brand-text");
    if (brandText) brandText.textContent = data.profile.name;
    document.getElementById(
      "footer-copy"
    ).textContent = `© ${new Date().getFullYear()} ${data.profile.name} · ${data.profile.institutionShort}`;

    const navHtml = PAGES.map(
      (p) =>
        `<button class="nav-btn" data-nav="${p.id}" type="button">${p.label}</button>`
    ).join("");
    document.getElementById("desktop-nav").innerHTML = navHtml;
    document.getElementById("mobile-nav").innerHTML = navHtml;

    const p = data.profile;
    document.getElementById("profile-sidebar").innerHTML = `
      <div class="avatar-frame">
        <img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.name)}" />
      </div>
      <div class="profile-info">
        <div class="profile-name">${escapeHtml(p.name)}</div>
        <p class="profile-role">${escapeHtml(p.role)}</p>
        <ul class="profile-focus-list">
          ${p.focusTags.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
        <ul class="profile-meta-list">
          <li class="profile-meta-item icon-location"><span class="meta-icon-wrap">${ICONS.location}</span><span>${escapeHtml(p.location)}</span></li>
          <li class="profile-meta-item icon-institution"><span class="meta-icon-wrap">${ICONS.institution}</span><span>${escapeHtml(p.institutionShort)}</span></li>
          <li class="profile-meta-item icon-email">
            <span class="meta-icon-wrap">${ICONS.email}</span>
            <button type="button" class="copy-email-btn" id="copy-email-btn" title="${escapeHtml(p.email)} (click to copy)">
              <span>Email</span>
            </button>
          </li>
          ${p.links
            .map(
              (l) => `
            <li class="profile-meta-item icon-${escapeHtml(l.icon)}">
              <span class="meta-icon-wrap">${ICONS[l.icon] || ICONS.researchgate}</span>
              <a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>
            </li>`
            )
            .join("")}
        </ul>
      </div>
    `;

    document.getElementById("copy-email-btn").addEventListener("click", () => {
      copyText(p.email, `Copied email: ${p.email}`);
    });
  }

  /* Page Renderers */
  let heroAnimCleanup = null;

  function renderHome() {
    const heroBg = data.hero.image
      ? ` style="background-image: linear-gradient(92deg, rgba(4, 13, 24, 0.92) 0%, rgba(5, 16, 29, 0.78) 38%, rgba(6, 18, 32, 0.22) 56%, rgba(6, 18, 32, 0.02) 76%), url('${escapeHtml(data.hero.image)}');"`
      : "";
    const heroTitleHtml =
      data.hero.titleTop && data.hero.titleAccent
        ? `${escapeHtml(data.hero.titleTop)}<br/><span class="hero-title-accent">${escapeHtml(data.hero.titleAccent)}</span>`
        : escapeHtml(data.hero.title);
    return `
      <section class="page-section home-section">
        <div class="hero-banner"${heroBg}>
          <canvas id="hero-sim-canvas" class="hero-sim-canvas" aria-hidden="true"></canvas>
          <div class="hero-content">
            ${data.hero.eyebrow ? `<div class="hero-eyebrow"><span class="hero-eyebrow-dot" aria-hidden="true"></span>${escapeHtml(data.hero.eyebrow)}</div>` : ""}
            <h1 class="hero-title">${heroTitleHtml}</h1>
            <p class="hero-subtitle">${escapeHtml(data.hero.subtitle)}</p>
          </div>
        </div>

        <div class="content-block home-bio prose">
          ${data.about.map((para) => `<p>${para}</p>`).join("")}
        </div>

        <div class="content-block">
          <h2 class="section-heading">Research Interests</h2>
          <div class="tag-list">
            ${data.researchInterests
              .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
              .join("")}
          </div>
        </div>

        ${
          data.appointments && data.appointments.length
            ? `<div class="content-block">
                <h2 class="section-heading">Academic Appointments</h2>
                <ul class="cv-list">
                  ${data.appointments
                    .map(
                      (a) =>
                        `<li class="cv-row"><span class="cv-date">${escapeHtml(a.year)}</span><span class="cv-desc">${escapeHtml(a.title)}</span></li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : ""
        }

        ${
          data.education && data.education.length
            ? `<div class="content-block">
                <h2 class="section-heading">Education</h2>
                <ul class="cv-list">
                  ${data.education
                    .map(
                      (e) =>
                        `<li class="cv-row"><span class="cv-date">${escapeHtml(e.year)}</span><span class="cv-desc">${escapeHtml(e.title)}</span></li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : ""
        }

        ${
          data.service && data.service.length
            ? `<div class="content-block">
                <h2 class="section-heading">Academic Service</h2>
                <ul class="cv-list">
                  ${data.service
                    .map(
                      (s) =>
                        `<li class="cv-row"><span class="cv-date">${escapeHtml(s.year)}</span><span class="cv-desc">${escapeHtml(s.title)}</span></li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : ""
        }

        <div class="home-quick-links">
          <button type="button" class="quick-link-btn" data-nav="research">Explore Research →</button>
          <button type="button" class="quick-link-btn" data-nav="publications">Publications</button>
          <button type="button" class="quick-link-btn" data-nav="news">News</button>
          <button type="button" class="quick-link-btn" data-nav="gallery">Gallery</button>
        </div>
      </section>
    `;
  }

  function renderResearch() {
    return `
      <section class="page-section">
        <h1 class="pub-page-title">Research</h1>
        <p class="page-lead">${escapeHtml(data.researchPageIntro.lead)}</p>

        <figure class="editorial-figure pillar-figure is-clickable" data-zoom-src="${escapeHtml(data.researchPageIntro.featuredImage)}" data-zoom-title="Fully Coupled THM–FDEM Framework" data-zoom-caption="" role="button" tabindex="0" title="Click to inspect full diagram">
          <img src="${escapeHtml(data.researchPageIntro.featuredImage)}" alt="Research framework diagram" class="${data.researchPageIntro.isDiagram ? "diagram-img" : ""}" />
        </figure>

        <div class="pillar-list">
          ${data.researchThemes
            .map((t) => {
              const related = t.representativePubIds
                .map((id) => data.publications.find((p) => p.id === id))
                .filter(Boolean);
              return `
                <article class="pillar-card">
                  <div class="pillar-header">
                    <span class="theme-num">${escapeHtml(t.number)}</span>
                    <h2 class="pillar-title">${escapeHtml(t.title)}</h2>
                  </div>
                  <p class="pillar-desc">${escapeHtml(t.detailDesc)}</p>
                  ${
                    t.figure
                      ? `<figure class="editorial-figure pillar-figure is-clickable" data-zoom-src="${escapeHtml(t.figure)}" data-zoom-title="${escapeHtml(t.title)}" data-zoom-caption="" role="button" tabindex="0" title="Click to inspect full diagram">
                          <img src="${escapeHtml(t.figure)}" alt="${escapeHtml(t.title)}" class="diagram-img" loading="lazy" />
                        </figure>`
                      : ""
                  }
                  <div class="pillar-footer">
                    <div class="tag-list">
                      ${t.methods.map((m) => `<span class="tag-chip">${escapeHtml(m)}</span>`).join("")}
                    </div>
                    ${
                      related.length
                        ? `<button type="button" class="section-link" data-nav="publications">Related papers (${related.length}) →</button>`
                        : ""
                    }
                  </div>
                </article>`;
            })
            .join("")}
        </div>

        ${
          data.projects && data.projects.length
            ? `<div class="content-block" style="margin-top: 38px;">
                <h2 class="section-heading">Research Projects &amp; Grants</h2>
                <ul class="honors-list">
                  ${data.projects
                    .map(
                      (pr) => `
                    <li class="honor-item">
                      <span class="honor-title"><strong>${escapeHtml(pr.agency)}</strong> — ${escapeHtml(pr.title)} <span style="color:var(--ink-muted)">(${escapeHtml(pr.role)})</span></span>
                      <span class="honor-year">${escapeHtml(pr.period)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : ""
        }
      </section>
    `;
  }

  function renderPublications() {
    const grouped = {};
    data.publications.forEach((p) => {
      if (!grouped[p.year]) grouped[p.year] = [];
      grouped[p.year].push(p);
    });
    const sortedYears = Object.keys(grouped).sort((a, b) => b - a);
    const scholarLink = (data.profile.links || []).find((l) => l.icon === "scholar");

    return `
      <section class="page-section publications-page">
        <h1 class="pub-page-title">Publications</h1>

        ${
          scholarLink
            ? `<p class="publications-intro">Peer-reviewed journal and conference publications († indicates corresponding author). A complete citation record is also maintained on <a href="${escapeHtml(scholarLink.url)}" target="_blank" rel="noopener noreferrer">Google Scholar</a>.</p>`
            : ""
        }

        ${sortedYears
          .map(
            (year) => `
          <div class="pub-year-group">
            <h2 class="pub-year-heading">${year}</h2>
            <div class="pub-list">
              ${grouped[year]
                .map((pub) => {
                  const cleanTitle = pub.title.replace(/\.+$/, "");
                  const vol = pub.volumeInfo ? `, ${pub.volumeInfo.replace(/\.+$/, "")}` : "";
                  const links = [
                    pub.pdfUrl
                      ? `<a class="pub-link-btn" href="${escapeHtml(pub.pdfUrl)}" target="_blank" rel="noopener noreferrer">PDF</a>`
                      : "",
                    pub.doiUrl
                      ? `<a class="pub-link-btn" href="${escapeHtml(pub.doiUrl)}" target="_blank" rel="noopener noreferrer">DOI</a>`
                      : "",
                    pub.codeUrl
                      ? `<a class="pub-link-btn" href="${escapeHtml(pub.codeUrl)}" target="_blank" rel="noopener noreferrer">Code</a>`
                      : ""
                  ]
                    .filter(Boolean)
                    .join("");
                  return `
                    <article class="pub-card">
                      <div class="pub-title">${escapeHtml(cleanTitle)}</div>
                      <div class="pub-authors">${highlightAuthor(pub.authors)}</div>
                      <div class="pub-journal-text"><em>${escapeHtml(pub.venue)}</em>${escapeHtml(vol)}.</div>
                      ${links ? `<div class="pub-links">${links}</div>` : ""}
                    </article>`;
                })
                .join("")}
            </div>
          </div>`
          )
          .join("")}
      </section>
    `;
  }

  function renderNews() {
    return `
      <section class="page-section news-page">
        <h1 class="pub-page-title">News</h1>
        <p class="news-intro">Selected milestones, publications, and academic service.</p>

        <div class="news-timeline">
          ${data.news
            .map(
              (n) => `
            <div class="news-item">
              <div class="news-year">${escapeHtml(n.date)}</div>
              <div class="news-content">
                <strong>${escapeHtml(n.category)}</strong> — ${n.text}
              </div>
            </div>`
            )
            .join("")}
        </div>
      </section>
    `;
  }

  function isVideoSrc(src) {
    return /\.(mp4|webm|ogg)$/i.test(src || "");
  }

  function renderGallery() {
    const categories = [
      "All",
      ...Array.from(new Set(data.gallery.map((g) => g.category).filter(Boolean)))
    ];
    const items = data.gallery
      .map((item, idx) => ({ item, idx }))
      .filter(
        ({ item }) =>
          state.galleryCategory === "All" || item.category === state.galleryCategory
      );

    return `
      <section class="page-section">
        <h1 class="pub-page-title">Gallery</h1>
        <p class="page-lead gallery-lead">Multiphysics FDEM animations (fault gouge fragmentation, dynamic earthquake rupture, THM, hydraulic fracturing, induced seismicity, and FSI). Select any item to zoom.</p>

        ${
          categories.length > 1
            ? `<div class="filter-bar">
                <div class="pill-group" aria-label="Filter gallery by category">
                  ${categories
                    .map(
                      (cat) =>
                        `<button type="button" class="filter-pill ${state.galleryCategory === cat ? "active" : ""}" data-gallery-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
                    )
                    .join("")}
                </div>
              </div>`
            : ""
        }

        <div class="gallery-grid">
          ${items
            .map(({ item, idx }) => {
              const cls = item.isDiagram ? "diagram-img" : "";
              const mediaHtml = isVideoSrc(item.src)
                ? `<video src="${escapeHtml(item.src)}" class="${cls}" autoplay loop muted playsinline style="width:100%;aspect-ratio:16/10;object-fit:${item.isDiagram ? "contain" : "cover"};"></video>`
                : `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" class="${cls}" loading="lazy" />`;
              return `
            <button type="button" class="gallery-card" data-gallery-idx="${idx}">
              ${mediaHtml}
              <div class="gallery-card-body">
                <div class="gallery-card-top">
                  <span class="gallery-card-title">${escapeHtml(item.title)}</span>
                  <span class="gallery-card-date">${escapeHtml(item.date)}</span>
                </div>
                <p class="gallery-card-caption">${escapeHtml(item.caption)}</p>
              </div>
            </button>`;
            })
            .join("")}
        </div>
      </section>
    `;
  }

  /* Main Render & Event Binding */
  function renderCurrentPage() {
    if (heroAnimCleanup) {
      heroAnimCleanup();
      heroAnimCleanup = null;
    }
    const main = document.getElementById("main-content");
    let html = "";
    switch (state.page) {
      case "research":
        html = renderResearch();
        break;
      case "publications":
        html = renderPublications();
        break;
      case "news":
        html = renderNews();
        break;
      case "gallery":
        html = renderGallery();
        break;
      default:
        html = renderHome();
    }
    main.innerHTML = html;
    document.body.setAttribute("data-page", state.page);

    document.querySelectorAll("[data-nav]").forEach((el) => {
      if (el.classList.contains("nav-btn")) {
        el.classList.toggle("active", el.getAttribute("data-nav") === state.page);
      }
    });

    bindPageEvents();
  }

  function navigateTo(pageId, pushHash = true) {
    const valid = PAGES.some((p) => p.id === pageId) ? pageId : "home";
    state.page = valid;
    if (pushHash && window.location.hash !== `#${valid}`) {
      window.location.hash = `#${valid}`;
    }
    document.getElementById("mobile-nav").classList.remove("open");
    document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", "false");
    renderCurrentPage();
    const rootStyle = document.documentElement.style;
    const prevBehavior = rootStyle.scrollBehavior;
    rootStyle.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    requestAnimationFrame(() => {
      rootStyle.scrollBehavior = prevBehavior;
    });
  }

  function bindPageEvents() {
    const main = document.getElementById("main-content");

    main.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-nav")));
    });

    if (document.getElementById("hero-sim-canvas")) {
      heroAnimCleanup = initHeroSimulation();
    }

    const searchInput = document.getElementById("pub-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.pubQuery = e.target.value;
        renderCurrentPage();
        const nextInput = document.getElementById("pub-search");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    main.querySelectorAll("[data-pub-year]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pubYear = btn.getAttribute("data-pub-year");
        renderCurrentPage();
      });
    });

    main.querySelectorAll("[data-pub-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pubType = btn.getAttribute("data-pub-type");
        renderCurrentPage();
      });
    });

    main.querySelectorAll("[data-pub-drawer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [id, kind] = btn.getAttribute("data-pub-drawer").split(":");
        state.openPubDrawer[id] = state.openPubDrawer[id] === kind ? null : kind;
        renderCurrentPage();
      });
    });

    main.querySelectorAll("[data-copy-bib]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pub = data.publications.find((p) => p.id === btn.getAttribute("data-copy-bib"));
        if (pub) copyText(pub.bibtex, "BibTeX copied to clipboard");
      });
    });

    main.querySelectorAll("[data-news-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.newsCategory = btn.getAttribute("data-news-cat");
        renderCurrentPage();
      });
    });

    main.querySelectorAll("[data-gallery-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.galleryCategory = btn.getAttribute("data-gallery-cat");
        renderCurrentPage();
      });
    });

    main.querySelectorAll("[data-gallery-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(Number(el.getAttribute("data-gallery-idx")));
      });
    });

    main.querySelectorAll("[data-zoom-src]").forEach((el) => {
      const openZoom = () => {
        openLightboxStandalone(
          el.getAttribute("data-zoom-src"),
          el.getAttribute("data-zoom-title") || "",
          el.getAttribute("data-zoom-caption") || ""
        );
      };
      el.addEventListener("click", openZoom);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openZoom();
        }
      });
    });
  }

  /* Lightbox */
  function openLightbox(index) {
    state.lightboxIndex = index;
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (prevBtn) prevBtn.style.display = "";
    if (nextBtn) nextBtn.style.display = "";
    updateLightbox();
    document.getElementById("lightbox").classList.add("open");
  }

  function openLightboxStandalone(src, title, caption) {
    state.lightboxIndex = -2;
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (prevBtn) prevBtn.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
    const media = document.querySelector(".lightbox-media");
    if (media) {
      media.classList.add("diagram-bg");
      media.innerHTML = `<img id="lightbox-img" src="${escapeHtml(src)}" alt="${escapeHtml(title)}" />`;
    }
    document.getElementById("lightbox-title").textContent = title;
    const capEl = document.getElementById("lightbox-caption");
    capEl.textContent = caption;
    capEl.style.display = caption ? "" : "none";
    document.getElementById("lightbox").classList.add("open");
  }

  function closeLightbox() {
    state.lightboxIndex = -1;
    document.getElementById("lightbox").classList.remove("open");
  }

  function updateLightbox() {
    const item = data.gallery[state.lightboxIndex];
    if (!item) return;
    const media = document.querySelector(".lightbox-media");
    if (media) {
      media.classList.toggle("diagram-bg", Boolean(item.isDiagram));
      if (isVideoSrc(item.src)) {
        media.innerHTML = `<video id="lightbox-video" src="${escapeHtml(item.src)}" controls autoplay loop playsinline style="width:100%;max-height:68vh;object-fit:contain;"></video>`;
      } else {
        media.innerHTML = `<img id="lightbox-img" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" />`;
      }
    }
    document.getElementById("lightbox-title").textContent = `${item.title} (${item.date})`;
    const capEl = document.getElementById("lightbox-caption");
    capEl.textContent = item.caption || "";
    capEl.style.display = item.caption ? "" : "none";
  }

  function stepLightbox(delta) {
    if (state.lightboxIndex < 0) return;
    const len = data.gallery.length;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightbox();
  }

  /* Refined 60fps THM & Hydraulic Fracture Propagation Overlay on Hero Banner */
  function initHeroSimulation() {
    const canvas = document.getElementById("hero-sim-canvas");
    if (!canvas || !canvas.getContext || !data.hero.image) return null;
    const ctx = canvas.getContext("2d");
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return null;

    const img = new Image();
    img.src = data.hero.image;
    let imgReady = false;
    img.onload = () => {
      imgReady = true;
    };

    // Pixel-calibrated normalized (u, v) paths on home-hero.jpg (1344x756)
    const INJ_WELL = [
      [0.546, 0.365], [0.546, 0.48], [0.547, 0.60], [0.556, 0.69],
      [0.580, 0.765], [0.635, 0.812], [0.715, 0.855], [0.800, 0.896]
    ];
    const PROD_WELL = [
      [0.835, 0.815], [0.745, 0.775], [0.662, 0.732], [0.620, 0.680],
      [0.600, 0.605], [0.596, 0.50], [0.596, 0.358]
    ];

    const FRACTURES = [
      { kind: "cold", delay: 0.04, pts: [[0.688, 0.745], [0.695, 0.695], [0.703, 0.640], [0.698, 0.578]] },
      { kind: "cold", delay: 0.14, pts: [[0.790, 0.795], [0.806, 0.742], [0.830, 0.705], [0.865, 0.682]] },
      { kind: "cold", delay: 0.08, pts: [[0.688, 0.745], [0.665, 0.768], [0.640, 0.810], [0.605, 0.868], [0.580, 0.905]] },
      { kind: "cold", delay: 0.16, pts: [[0.692, 0.840], [0.678, 0.890], [0.672, 0.942], [0.652, 0.978]] },
      { kind: "cold", delay: 0.00, pts: [[0.645, 0.815], [0.678, 0.822], [0.712, 0.792], [0.735, 0.768]] },
      { kind: "hot", delay: 0.10, pts: [[0.735, 0.768], [0.748, 0.705], [0.766, 0.640], [0.788, 0.562]] },
      { kind: "hot", delay: 0.20, pts: [[0.752, 0.698], [0.792, 0.680], [0.828, 0.655], [0.855, 0.605]] },
      { kind: "hot", delay: 0.18, pts: [[0.762, 0.876], [0.775, 0.925], [0.798, 0.962]] },
      { kind: "hot", delay: 0.24, pts: [[0.785, 0.828], [0.825, 0.858], [0.862, 0.878], [0.892, 0.862]] },
      { kind: "hot", delay: 0.12, pts: [[0.610, 0.665], [0.586, 0.705], [0.555, 0.742], [0.525, 0.775]] },
      { kind: "hot", delay: 0.22, pts: [[0.728, 0.862], [0.712, 0.915], [0.702, 0.960]] }
    ];

    function samplePolyline(pts, t) {
      const clamped = Math.max(0, Math.min(1, t));
      const segs = [];
      let total = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        segs.push(d);
        total += d;
      }
      let target = clamped * total;
      for (let i = 0; i < segs.length; i++) {
        if (target <= segs[i] || i === segs.length - 1) {
          const frac = segs[i] > 0 ? target / segs[i] : 0;
          return [
            pts[i][0] + (pts[i + 1][0] - pts[i][0]) * frac,
            pts[i][1] + (pts[i + 1][1] - pts[i][1]) * frac
          ];
        }
        target -= segs[i];
      }
      return pts[pts.length - 1];
    }

    let cw = 0;
    let ch = 0;
    let dpr = 1;
    let rafId = null;
    let startTime = performance.now();
    const aeRings = [];
    let lastRingSpawn = 0;

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      cw = Math.max(1, Math.floor(rect.width));
      ch = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cw * dpr);
      canvas.height = Math.floor(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getTransform() {
      const imgW = imgReady && img.naturalWidth ? img.naturalWidth : 1344;
      const imgH = imgReady && img.naturalHeight ? img.naturalHeight : 756;
      const imgAspect = imgW / imgH;
      const boxAspect = cw / ch;
      let drawW, drawH, ox, oy;
      if (boxAspect > imgAspect) {
        drawW = cw;
        drawH = cw / imgAspect;
        ox = 0;
        oy = (ch - drawH) * 0.5;
      } else {
        drawH = ch;
        drawW = ch * imgAspect;
        ox = cw - drawW;
        oy = 0;
      }
      return { drawW, drawH, ox, oy };
    }

    function drawPartialPolyline(pts, frac, toXY) {
      if (frac <= 0.001) return null;
      const segs = [];
      let total = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        segs.push(d);
        total += d;
      }
      let rem = Math.min(1, frac) * total;
      ctx.beginPath();
      const [sx, sy] = toXY(pts[0][0], pts[0][1]);
      ctx.moveTo(sx, sy);
      let tip = [sx, sy];
      for (let i = 0; i < segs.length; i++) {
        if (rem >= segs[i]) {
          const [nx, ny] = toXY(pts[i + 1][0], pts[i + 1][1]);
          ctx.lineTo(nx, ny);
          tip = [nx, ny];
          rem -= segs[i];
        } else {
          const f = segs[i] > 0 ? rem / segs[i] : 0;
          const [tx, ty] = toXY(
            pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
            pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f
          );
          ctx.lineTo(tx, ty);
          tip = [tx, ty];
          break;
        }
      }
      ctx.stroke();
      return tip;
    }

    function render(now) {
      rafId = window.requestAnimationFrame(render);
      if (document.hidden || !imgReady || cw < 2 || ch < 2) return;

      const elapsed = (now - startTime) / 1000;
      const cycleSec = 11.5;
      const cycle = (elapsed % cycleSec) / cycleSec;
      const thermalWave = 0.5 - 0.5 * Math.cos(elapsed * 0.5);

      const { drawW, drawH, ox, oy } = getTransform();
      const toXY = (u, v) => [ox + u * drawW, oy + v * drawH];

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, ox, oy, drawW, drawH);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 1. Soft THM Thermal Drawdown & Heat Extraction Field
      const [cx, cy] = toXY(0.675, 0.805);
      const coldR = drawW * (0.09 + 0.05 * thermalWave);
      const coldGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coldR);
      coldGrad.addColorStop(0, `rgba(48, 212, 236, ${(0.12 + 0.1 * thermalWave).toFixed(3)})`);
      coldGrad.addColorStop(0.55, `rgba(34, 200, 178, ${(0.06 + 0.04 * thermalWave).toFixed(3)})`);
      coldGrad.addColorStop(1, "rgba(34, 200, 224, 0)");
      ctx.fillStyle = coldGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coldR, 0, Math.PI * 2);
      ctx.fill();

      const [hx, hy] = toXY(0.768, 0.795);
      const hotIntensity = 1 - thermalWave * 0.42;
      const hotR = drawW * (0.11 + 0.02 * Math.sin(elapsed * 0.8));
      const hotGrad = ctx.createRadialGradient(hx, hy, 0, hx, hy, hotR);
      hotGrad.addColorStop(0, `rgba(248, 158, 52, ${(0.15 * hotIntensity).toFixed(3)})`);
      hotGrad.addColorStop(0.55, `rgba(235, 114, 28, ${(0.07 * hotIntensity).toFixed(3)})`);
      hotGrad.addColorStop(1, "rgba(235, 114, 28, 0)");
      ctx.fillStyle = hotGrad;
      ctx.beginPath();
      ctx.arc(hx, hy, hotR, 0, Math.PI * 2);
      ctx.fill();

      // 2. Subtle Surface Aurora Shimmer
      const [ax, ay] = toXY(0.79, 0.09);
      const aPulse = 0.5 + 0.5 * Math.sin(elapsed * 0.7);
      const aGrad = ctx.createRadialGradient(ax, ay, 0, ax, ay, drawW * 0.16);
      aGrad.addColorStop(0, `rgba(52, 235, 188, ${(0.07 + 0.05 * aPulse).toFixed(3)})`);
      aGrad.addColorStop(0.55, `rgba(160, 96, 238, ${(0.035 + 0.03 * (1 - aPulse)).toFixed(3)})`);
      aGrad.addColorStop(1, "rgba(52, 235, 188, 0)");
      ctx.fillStyle = aGrad;
      ctx.beginPath();
      ctx.arc(ax, ay, drawW * 0.16, 0, Math.PI * 2);
      ctx.fill();

      // 3. Refined Hydraulic & Thermal Fracture Propagation + Subtle AE Pulses
      const cycleFade = cycle > 0.86 ? Math.max(0, 1 - (cycle - 0.86) / 0.14) : 1;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < FRACTURES.length; i++) {
        const f = FRACTURES[i];
        const localT = (cycle - f.delay) / 0.54;
        if (localT <= 0) continue;
        const frac = Math.min(1, localT);
        const isGrowing = localT > 0.04 && localT < 0.98;
        const isCold = f.kind === "cold";

        const glowColor = isCold
          ? `rgba(64, 218, 240, ${(0.34 * cycleFade).toFixed(3)})`
          : `rgba(${Math.round(248 - 72 * thermalWave)}, ${Math.round(166 + 44 * thermalWave)}, ${Math.round(62 + 110 * thermalWave)}, ${(0.34 * cycleFade).toFixed(3)})`;
        const coreColor = isCold
          ? `rgba(205, 248, 255, ${(0.56 * cycleFade).toFixed(3)})`
          : `rgba(255, 232, 184, ${(0.52 * cycleFade).toFixed(3)})`;

        ctx.lineWidth = Math.max(2.6, drawW * 0.003);
        ctx.strokeStyle = glowColor;
        drawPartialPolyline(f.pts, frac, toXY);

        ctx.lineWidth = Math.max(1.0, drawW * 0.0011);
        ctx.strokeStyle = coreColor;
        const tip = drawPartialPolyline(f.pts, frac, toXY);

        if (tip && isGrowing) {
          const tipR = Math.max(5.5, drawW * 0.0085);
          const tipGrad = ctx.createRadialGradient(tip[0], tip[1], 0, tip[0], tip[1], tipR);
          tipGrad.addColorStop(0, "rgba(245, 252, 255, 0.78)");
          tipGrad.addColorStop(0.45, isCold ? "rgba(56, 224, 210, 0.42)" : "rgba(248, 182, 68, 0.42)");
          tipGrad.addColorStop(1, "rgba(56, 224, 210, 0)");
          ctx.fillStyle = tipGrad;
          ctx.beginPath();
          ctx.arc(tip[0], tip[1], tipR, 0, Math.PI * 2);
          ctx.fill();

          if (now - lastRingSpawn > 650 && Math.random() < 0.06) {
            aeRings.push({
              x: tip[0],
              y: tip[1],
              r: 2,
              maxR: Math.max(14, drawW * 0.018),
              isCold,
              life: 0
            });
            lastRingSpawn = now;
          }
        }
      }

      for (let i = aeRings.length - 1; i >= 0; i--) {
        const ring = aeRings[i];
        ring.life += 0.028;
        ring.r = 2 + (ring.maxR - 2) * ring.life;
        const a = Math.max(0, (1 - ring.life) * 0.4);
        ctx.lineWidth = 0.9;
        ctx.strokeStyle = ring.isCold
          ? `rgba(110, 236, 248, ${a.toFixed(3)})`
          : `rgba(248, 194, 96, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        if (ring.life >= 1) aeRings.splice(i, 1);
      }

      // 4. Refined Cold Fluid Flow Descending Injection Well
      const injCount = 10;
      for (let i = 0; i < injCount; i++) {
        const t = ((elapsed * 0.19) + i / injCount) % 1;
        const [u, v] = samplePolyline(INJ_WELL, t);
        const [px, py] = toXY(u, v);
        const edgeFade = Math.sin(t * Math.PI);
        const pr = Math.max(2.6, drawW * 0.0036);
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pr * 2.1);
        pGrad.addColorStop(0, `rgba(210, 250, 255, ${(0.68 * edgeFade).toFixed(3)})`);
        pGrad.addColorStop(0.45, `rgba(56, 214, 242, ${(0.36 * edgeFade).toFixed(3)})`);
        pGrad.addColorStop(1, "rgba(56, 214, 242, 0)");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, pr * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Refined Heated Geothermal Fluid Rising Production Well
      const prodCount = 9;
      for (let i = 0; i < prodCount; i++) {
        const t = ((elapsed * 0.18) + i / prodCount) % 1;
        const [u, v] = samplePolyline(PROD_WELL, t);
        const [px, py] = toXY(u, v);
        const edgeFade = Math.sin(t * Math.PI);
        const pr = Math.max(2.6, drawW * 0.0036);
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pr * 2.1);
        pGrad.addColorStop(0, `rgba(255, 240, 200, ${(0.68 * edgeFade).toFixed(3)})`);
        pGrad.addColorStop(0.45, `rgba(248, 158, 52, ${(0.38 * edgeFade).toFixed(3)})`);
        pGrad.addColorStop(1, "rgba(248, 140, 36, 0)");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, pr * 2.1, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // 6. Clean left-side dark scrim for crisp text legibility
      const scrim = ctx.createLinearGradient(0, 0, cw, 0);
      scrim.addColorStop(0, "rgba(4, 13, 24, 0.92)");
      scrim.addColorStop(0.38, "rgba(5, 16, 29, 0.78)");
      scrim.addColorStop(0.56, "rgba(6, 18, 32, 0.2)");
      scrim.addColorStop(0.76, "rgba(6, 18, 32, 0.02)");
      scrim.addColorStop(1, "rgba(6, 18, 32, 0)");
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, cw, ch);
    }

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    resize();
    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }

  /* Ambient Starry Night Sky (Dark) & Finite-Element Mesh (Light) */
  function initAmbientMesh() {
    const canvas = document.getElementById("bg-mesh-canvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let stars = [];
    let meteors = [];
    let springPetals = [];
    let springMotes = [];
    let summerLeaves = [];
    let summerDandelions = [];
    let summerBokeh = [];
    let summerRipples = [];
    let autumnLeaves = [];
    let autumnMotes = [];
    let winterFlurries = [];
    let winterCrystals = [];
    let winterGlints = [];
    let rafId = null;
    let tick = 0;
    let nextMeteorAt = 35;
    let lastRippleAt = 0;
    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };

    const STAR_PALETTE = [
      [240, 252, 255], // crisp arctic white
      [167, 243, 208], // aurora emerald starlight
      [125, 211, 252], // glacier cyan star
      [216, 180, 254], // high-altitude aurora violet
      [224, 242, 254]  // pale sky star
    ];

    const SAKURA_PALETTE = [
      { base: [255, 244, 248], tip: [244, 132, 168] },
      { base: [255, 236, 243], tip: [236, 114, 156] },
      { base: [255, 248, 250], tip: [249, 168, 198] },
      { base: [254, 230, 238], tip: [224, 96, 140] }
    ];

    const SUMMER_LEAF_PALETTE = [
      [16, 185, 129],
      [52, 211, 153],
      [13, 148, 136],
      [45, 212, 191],
      [110, 231, 183]
    ];

    const SUMMER_BOKEH_PALETTE = [
      [56, 189, 248],
      [45, 212, 191],
      [253, 224, 71],
      [125, 211, 252],
      [110, 231, 183]
    ];

    const MAPLE_PALETTE = [
      [201, 59, 43],  // deep Kyoto crimson
      [220, 93, 40],  // vermilion maple
      [232, 127, 36], // burnt autumn orange
      [184, 50, 39]   // dark scarlet
    ];

    const GINKGO_PALETTE = [
      [234, 179, 8],  // goldenrod ginkgo
      [226, 154, 31], // honey amber
      [245, 194, 66]  // sunlit yellow
    ];

    function buildScene() {
      const area = width * height;

      // Constellation / finite-element nodes
      const nodeCount = Math.max(30, Math.min(58, Math.round(area / 28000)));
      nodes = [];
      for (let i = 0; i < nodeCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.1 + Math.random() * 0.18;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.3 + Math.random() * 1.2,
          accent: i % 3 === 0,
          phase: Math.random() * Math.PI * 2
        });
      }

      // Ultra-dense 3-tier twinkling Arctic starfield for Starry Night mode
      const starCount = Math.max(720, Math.min(1250, Math.round(area / 1250)));
      stars = [];
      for (let i = 0; i < starCount; i++) {
        const tier = Math.random();
        const isHero = tier > 0.972;
        const isBright = tier > 0.92;
        const isMid = tier > 0.58;
        const color = STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)];
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: isHero
            ? 1.75 + Math.random() * 0.85
            : isBright
              ? 1.2 + Math.random() * 0.6
              : isMid
                ? 0.8 + Math.random() * 0.5
                : 0.45 + Math.random() * 0.4,
          baseAlpha: isHero
            ? 0.86 + Math.random() * 0.14
            : isBright
              ? 0.68 + Math.random() * 0.28
              : isMid
                ? 0.48 + Math.random() * 0.36
                : 0.28 + Math.random() * 0.38,
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.036,
          driftX: (Math.random() - 0.5) * 0.035,
          driftY: (Math.random() - 0.5) * 0.02,
          glow: isBright,
          sparkle: isHero,
          rgb: color
        });
      }
      meteors = [];
      spawnMeteor();

      // Spring: 3D-tumbling Sakura Petals & Warm Pollen Motes
      const petalCount = Math.max(92, Math.min(138, Math.round(area / 10800)));
      springPetals = [];
      for (let i = 0; i < petalCount; i++) {
        const depth = 0.48 + Math.random() * 0.88;
        springPetals.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (0.42 + Math.random() * 0.85) * depth,
          vy: (0.55 + Math.random() * 0.85) * depth,
          size: (5.6 + Math.random() * 6.8) * depth,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.038,
          flip: Math.random() * Math.PI * 2,
          flipSpeed: 0.022 + Math.random() * 0.034,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.014 + Math.random() * 0.018,
          swayAmp: 0.35 + Math.random() * 0.65,
          alpha: 0.52 + Math.min(0.42, depth * 0.38),
          palette: SAKURA_PALETTE[Math.floor(Math.random() * SAKURA_PALETTE.length)]
        });
      }
      springMotes = [];
      for (let i = 0; i < 48; i++) {
        springMotes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.4) * 0.28,
          vy: -(0.14 + Math.random() * 0.32),
          r: 2.2 + Math.random() * 5.2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.018 + Math.random() * 0.025,
          warm: i % 2 === 0
        });
      }

      // Summer: Sunlit Jade Leaves, Dandelion Fluff & Luminous Bokeh
      summerLeaves = [];
      const sumLeafCount = Math.max(54, Math.min(82, Math.round(area / 18000)));
      for (let i = 0; i < sumLeafCount; i++) {
        const depth = 0.58 + Math.random() * 0.72;
        summerLeaves.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (0.55 + Math.random() * 0.85) * depth,
          vy: (0.2 + Math.random() * 0.44) * depth,
          size: (8 + Math.random() * 7.5) * depth,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.024,
          flip: Math.random() * Math.PI * 2,
          flipSpeed: 0.018 + Math.random() * 0.024,
          swayPhase: Math.random() * Math.PI * 2,
          alpha: 0.48 + Math.min(0.36, depth * 0.3),
          rgb: SUMMER_LEAF_PALETTE[Math.floor(Math.random() * SUMMER_LEAF_PALETTE.length)]
        });
      }
      summerDandelions = [];
      for (let i = 0; i < 46; i++) {
        summerDandelions.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.35 + Math.random() * 0.55,
          vy: -(0.18 + Math.random() * 0.35),
          size: 6 + Math.random() * 6,
          tilt: (Math.random() - 0.5) * 0.7,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.62 + Math.random() * 0.32
        });
      }
      summerBokeh = [];
      for (let i = 0; i < 68; i++) {
        summerBokeh.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.35) * 0.25,
          vy: -(0.08 + Math.random() * 0.22),
          r: 5 + Math.random() * 15,
          phase: Math.random() * Math.PI * 2,
          speed: 0.014 + Math.random() * 0.022,
          alpha: 0.16 + Math.random() * 0.24,
          rgb: SUMMER_BOKEH_PALETTE[Math.floor(Math.random() * SUMMER_BOKEH_PALETTE.length)]
        });
      }
      summerRipples = [];

      // Autumn: Japanese Maple (Momiji) & Golden Ginkgo Leaves + Amber Motes
      const autCount = Math.max(76, Math.min(112, Math.round(area / 13200)));
      autumnLeaves = [];
      for (let i = 0; i < autCount; i++) {
        const depth = 0.52 + Math.random() * 0.78;
        const isMaple = Math.random() < 0.56;
        const palette = isMaple ? MAPLE_PALETTE : GINKGO_PALETTE;
        autumnLeaves.push({
          kind: isMaple ? "maple" : "ginkgo",
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (0.4 + Math.random() * 0.85) * depth,
          vy: (0.58 + Math.random() * 0.92) * depth,
          size: (isMaple ? 9.5 + Math.random() * 7.8 : 9 + Math.random() * 6.8) * depth,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.032,
          flip: Math.random() * Math.PI * 2,
          flipSpeed: 0.02 + Math.random() * 0.03,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.014 + Math.random() * 0.018,
          alpha: 0.58 + Math.min(0.36, depth * 0.32),
          rgb: palette[Math.floor(Math.random() * palette.length)]
        });
      }
      autumnMotes = [];
      for (let i = 0; i < 48; i++) {
        autumnMotes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.12 + Math.random() * 0.28,
          vy: (Math.random() - 0.45) * 0.22,
          r: 2 + Math.random() * 4.8,
          phase: Math.random() * Math.PI * 2,
          speed: 0.016 + Math.random() * 0.024
        });
      }

      // Winter: Multi-Depth Snowfall, 6-Pointed Dendrite Crystals & Frost Glints
      const flurryCount = Math.max(135, Math.min(195, Math.round(area / 8200)));
      winterFlurries = [];
      for (let i = 0; i < flurryCount; i++) {
        const depth = 0.38 + Math.random() * 0.92;
        winterFlurries.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.32) * 0.48 * depth,
          vy: (0.55 + Math.random() * 1.15) * depth,
          r: (1.5 + Math.random() * 3.1) * depth,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.012 + Math.random() * 0.02,
          alpha: 0.54 + Math.min(0.44, depth * 0.42),
          icy: i % 3 === 0
        });
      }
      const crystalCount = Math.max(36, Math.min(54, Math.round(area / 29000)));
      winterCrystals = [];
      for (let i = 0; i < crystalCount; i++) {
        const depth = 0.65 + Math.random() * 0.65;
        winterCrystals.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.35) * 0.42 * depth,
          vy: (0.42 + Math.random() * 0.68) * depth,
          r: (7 + Math.random() * 7.5) * depth,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.016,
          swayPhase: Math.random() * Math.PI * 2,
          alpha: 0.36 + depth * 0.34
        });
      }
      winterGlints = [];
      for (let i = 0; i < 40; i++) {
        winterGlints.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: 3 + Math.random() * 5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.026 + Math.random() * 0.036
        });
      }
    }

    function spawnMeteor() {
      const startX = width * (0.06 + Math.random() * 0.92);
      const startY = height * (0.02 + Math.random() * 0.58);
      const angle = (Math.PI * 0.72) + (Math.random() - 0.5) * 0.24; // graceful diagonal streak
      const speed = 8.5 + Math.random() * 6.5;
      const isViolet = Math.random() > 0.62;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 95 + Math.random() * 95,
        width: 1.4 + Math.random() * 0.9,
        isViolet,
        life: 0,
        maxLife: 34 + Math.floor(Math.random() * 24)
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
      if (reducedMotion) drawFrame(false);
    }

    function drawAuroraWaves() {
      const ribbons = [
        {
          yBase: height * 0.22,
          amp: 56,
          freq: 0.0024,
          speed: 0.009,
          spread: 180,
          c1: "rgba(34, 245, 186, 0.12)",
          c2: "rgba(56, 189, 248, 0.09)",
          c3: "rgba(168, 85, 247, 0.07)"
        },
        {
          yBase: height * 0.36,
          amp: 44,
          freq: 0.0019,
          speed: -0.007,
          spread: 165,
          c1: "rgba(168, 85, 247, 0.08)",
          c2: "rgba(34, 245, 186, 0.11)",
          c3: "rgba(34, 211, 238, 0.08)"
        }
      ];

      const step = Math.max(36, Math.floor(width / 26));
      for (let r = 0; r < ribbons.length; r++) {
        const rb = ribbons[r];
        const hGrad = ctx.createLinearGradient(0, rb.yBase - rb.spread, width, rb.yBase + rb.spread);
        hGrad.addColorStop(0, rb.c1);
        hGrad.addColorStop(0.5, rb.c2);
        hGrad.addColorStop(1, rb.c3);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, rb.yBase - rb.spread);
        for (let x = 0; x <= width + step; x += step) {
          const y =
            rb.yBase +
            Math.sin(x * rb.freq + tick * rb.speed) * rb.amp +
            Math.cos(x * rb.freq * 1.7 - tick * rb.speed * 0.7) * (rb.amp * 0.45);
          ctx.lineTo(x, y - rb.spread * 0.45);
        }
        for (let x = width + step; x >= 0; x -= step) {
          const y =
            rb.yBase +
            Math.sin(x * rb.freq + tick * rb.speed) * rb.amp +
            Math.cos(x * rb.freq * 1.7 - tick * rb.speed * 0.7) * (rb.amp * 0.45);
          ctx.lineTo(x, y + rb.spread * 0.75);
        }
        ctx.closePath();
        ctx.fillStyle = hGrad;
        ctx.fill();
        ctx.restore();
      }
    }

    function drawStarryNight(advance) {
      // 0. Flowing Aurora Borealis light ribbons
      drawAuroraWaves();

      // 1. Twinkling multi-depth starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (advance) {
          s.x += s.driftX;
          s.y += s.driftY;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;
        }
        const twinkle = 0.58 + 0.42 * Math.sin(tick * s.speed + s.phase);
        const alpha = Math.min(1, s.baseAlpha * twinkle);
        const [r, g, b] = s.rgb;

        if (s.glow) {
          const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4.2);
          halo.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.5).toFixed(3)})`);
          halo.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 4.2, 0, Math.PI * 2);
          ctx.fillStyle = halo;
          ctx.fill();
        }

        if (s.sparkle) {
          const spike = s.r * (3.6 + 1.4 * twinkle);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.55).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(s.x - spike, s.y);
          ctx.lineTo(s.x + spike, s.y);
          ctx.moveTo(s.x, s.y - spike);
          ctx.lineTo(s.x, s.y + spike);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // 2. Subtle celestial constellation / finite-element mesh lines
      const maxEdge = 165;
      const maxMouse = 185;
      ctx.lineWidth = 0.75;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxEdge) {
            const alpha = (1 - d / maxEdge) * 0.16;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(94, 242, 208, ${alpha.toFixed(3)})`;
            ctx.stroke();
          }
        }
      }

      if (mouse.active) {
        ctx.lineWidth = 0.95;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dm = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (dm < maxMouse) {
            const alpha = (1 - dm / maxMouse) * 0.4;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(52, 245, 197, ${alpha.toFixed(3)})`;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const nearMouse = mouse.active && Math.hypot(n.x - mouse.x, n.y - mouse.y) < maxMouse;
        const pulse = 0.7 + 0.3 * Math.sin(tick * 0.025 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearMouse ? n.r + 0.95 : n.r, 0, Math.PI * 2);
        ctx.fillStyle =
          n.accent || nearMouse
            ? `rgba(52, 245, 197, ${(0.78 * pulse).toFixed(3)})`
            : `rgba(186, 230, 253, ${(0.5 * pulse).toFixed(3)})`;
        ctx.fill();
      }

      // 3. Frequent graceful aurora meteor shower
      if (advance) {
        if (tick >= nextMeteorAt) {
          spawnMeteor();
          // Occasionally spawn a paired meteor for a richer meteor-shower feel
          if (Math.random() < 0.32 && meteors.length < 6) {
            spawnMeteor();
          }
          nextMeteorAt = tick + 42 + Math.floor(Math.random() * 68);
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life += 1;
          const progress = m.life / m.maxLife;
          const fade = Math.sin(Math.min(1, progress) * Math.PI);
          const mag = Math.hypot(m.vx, m.vy) || 1;
          const tx = m.x - (m.vx / mag) * m.len;
          const ty = m.y - (m.vy / mag) * m.len;

          const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
          grad.addColorStop(0, `rgba(242, 255, 252, ${(0.96 * fade).toFixed(3)})`);
          if (m.isViolet) {
            grad.addColorStop(0.28, `rgba(192, 132, 252, ${(0.62 * fade).toFixed(3)})`);
            grad.addColorStop(0.68, `rgba(56, 189, 248, ${(0.3 * fade).toFixed(3)})`);
            grad.addColorStop(1, "rgba(56, 189, 248, 0)");
          } else {
            grad.addColorStop(0.28, `rgba(52, 245, 197, ${(0.65 * fade).toFixed(3)})`);
            grad.addColorStop(0.68, `rgba(168, 85, 247, ${(0.32 * fade).toFixed(3)})`);
            grad.addColorStop(1, "rgba(168, 85, 247, 0)");
          }

          ctx.lineWidth = m.width;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tx, ty);
          ctx.strokeStyle = grad;
          ctx.stroke();

          // Luminous meteor head glow
          const headGrad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 6);
          headGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * fade).toFixed(3)})`);
          headGrad.addColorStop(0.45, m.isViolet
            ? `rgba(192, 132, 252, ${(0.45 * fade).toFixed(3)})`
            : `rgba(52, 245, 197, ${(0.45 * fade).toFixed(3)})`);
          headGrad.addColorStop(1, "rgba(52, 245, 197, 0)");
          ctx.fillStyle = headGrad;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 6, 0, Math.PI * 2);
          ctx.fill();

          if (m.life >= m.maxLife) meteors.splice(i, 1);
        }
      }
    }

    /* Spring — Drifting Osaka Sakura Petals & Sunlit Blossom Mist */
    function drawSakuraPetal(p) {
      const s = p.size;
      const scaleY = 0.42 + 0.58 * Math.abs(Math.cos(p.flip));
      const [br, bg, bb] = p.palette.base;
      const [tr, tg, tb] = p.palette.tip;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.scale(1, scaleY);

      const grad = ctx.createLinearGradient(0, -s * 0.8, 0, s * 0.9);
      grad.addColorStop(0, `rgba(${br}, ${bg}, ${bb}, ${p.alpha.toFixed(3)})`);
      grad.addColorStop(0.58, `rgba(${tr}, ${tg}, ${tb}, ${(p.alpha * 0.92).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${Math.max(0, tr - 22)}, ${Math.max(0, tg - 26)}, ${Math.max(0, tb - 18)}, ${(p.alpha * 0.86).toFixed(3)})`);

      ctx.beginPath();
      ctx.moveTo(0, -s * 0.88);
      ctx.bezierCurveTo(s * 0.78, -s * 0.52, s * 0.86, s * 0.45, s * 0.2, s * 0.92);
      ctx.lineTo(0, s * 0.66); // iconic sakura apical notch
      ctx.lineTo(-s * 0.2, s * 0.92);
      ctx.bezierCurveTo(-s * 0.86, s * 0.45, -s * 0.78, -s * 0.52, 0, -s * 0.88);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = `rgba(255, 255, 255, ${(p.alpha * 0.35).toFixed(3)})`;
      ctx.lineWidth = 0.6;
      ctx.stroke();
      ctx.restore();
    }

    function drawSpring(advance) {
      const wind = Math.sin(tick * 0.0085) * 0.55 + Math.cos(tick * 0.004) * 0.24;

      // Soft sunlit blossom pollen motes
      for (let i = 0; i < springMotes.length; i++) {
        const m = springMotes[i];
        if (advance) {
          m.x += m.vx + wind * 0.14;
          m.y += m.vy;
          if (m.y < -16) {
            m.y = height + 16;
            m.x = Math.random() * width;
          }
          if (m.x > width + 16) m.x = -16;
          if (m.x < -16) m.x = width + 16;
        }
        const pulse = 0.45 + 0.55 * Math.sin(tick * m.speed + m.phase);
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.2);
        const col = m.warm ? "255, 224, 178" : "248, 176, 206";
        grad.addColorStop(0, `rgba(${col}, ${(0.42 * pulse).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${col}, 0)`);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 3D-tumbling sakura petals with gentle mouse breeze deflection
      for (let i = 0; i < springPetals.length; i++) {
        const p = springPetals[i];
        if (advance) {
          const sway = Math.sin(tick * p.swaySpeed + p.swayPhase) * p.swayAmp;
          p.x += p.vx + wind + sway * 0.45;
          p.y += p.vy + Math.cos(tick * p.swaySpeed + p.swayPhase) * 0.18;
          p.angle += p.spin + wind * 0.008;
          p.flip += p.flipSpeed;

          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 135) {
              const force = (1 - dist / 135) * 1.45;
              p.x += (dx / dist) * force + mouse.vx * 0.08;
              p.y += (dy / dist) * force + mouse.vy * 0.06;
              p.angle += force * 0.04;
            }
          }

          if (p.y > height + 24) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 26) p.x = -22;
          if (p.x < -26) p.x = width + 22;
        }
        drawSakuraPetal(p);
      }
    }

    /* Summer — Crepuscular Sunbeams, Fresh Emerald Leaves, Dandelion Seeds & Bokeh */
    function drawSummer(advance) {
      // 1. Soft diagonal sunlit beams from top-right
      ctx.save();
      const beamPulse = 0.78 + 0.22 * Math.sin(tick * 0.012);
      const beams = [
        { x: width * 0.76, w: width * 0.16, a: 0.095 },
        { x: width * 0.92, w: width * 0.2, a: 0.11 },
        { x: width * 0.56, w: width * 0.12, a: 0.065 }
      ];
      for (let i = 0; i < beams.length; i++) {
        const b = beams[i];
        const drift = Math.sin(tick * 0.006 + i * 1.8) * 28;
        const grad = ctx.createLinearGradient(b.x + drift, 0, b.x - height * 0.42 + drift, height * 0.85);
        grad.addColorStop(0, `rgba(255, 250, 214, ${(b.a * beamPulse).toFixed(3)})`);
        grad.addColorStop(0.6, `rgba(186, 240, 252, ${(b.a * 0.45 * beamPulse).toFixed(3)})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.beginPath();
        ctx.moveTo(b.x - b.w * 0.5 + drift, 0);
        ctx.lineTo(b.x + b.w * 0.5 + drift, 0);
        ctx.lineTo(b.x - height * 0.42 + b.w * 0.85 + drift, height * 0.88);
        ctx.lineTo(b.x - height * 0.42 - b.w * 0.35 + drift, height * 0.88);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }
      ctx.restore();

      // 2. Luminous sunlit bokeh orbs
      for (let i = 0; i < summerBokeh.length; i++) {
        const o = summerBokeh[i];
        if (advance) {
          o.x += o.vx;
          o.y += o.vy;
          if (o.y < -28) {
            o.y = height + 28;
            o.x = Math.random() * width;
          }
          if (o.x > width + 28) o.x = -28;
          if (o.x < -28) o.x = width + 28;
        }
        const pulse = 0.6 + 0.4 * Math.sin(tick * o.speed + o.phase);
        const [r, g, b] = o.rgb;
        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(o.alpha * pulse).toFixed(3)})`);
        grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${(o.alpha * 0.38 * pulse).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 3. Subtle interactive breeze/water ripple rings near pointer
      if (advance) {
        for (let i = summerRipples.length - 1; i >= 0; i--) {
          const rp = summerRipples[i];
          rp.r += 1.25;
          rp.alpha *= 0.962;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(14, 165, 233, ${rp.alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
          if (rp.alpha < 0.015 || rp.r > 90) summerRipples.splice(i, 1);
        }
      }

      // 4. Drifting airy dandelion seeds
      const breeze = Math.sin(tick * 0.009) * 0.45 + 0.25;
      for (let i = 0; i < summerDandelions.length; i++) {
        const d = summerDandelions[i];
        if (advance) {
          d.x += d.vx + breeze * 0.4;
          d.y += d.vy + Math.sin(tick * 0.02 + d.phase) * 0.26;
          if (d.y < -22) {
            d.y = height + 22;
            d.x = Math.random() * width;
          }
          if (d.x > width + 22) d.x = -22;
        }
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(d.tilt + Math.sin(tick * 0.018 + d.phase) * 0.16);
        const s = d.size;
        // Stem + seed base
        ctx.strokeStyle = `rgba(14, 116, 128, ${(d.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.85);
        ctx.lineTo(0, -s * 0.2);
        ctx.stroke();

        // Delicate radiating teal-tinted white pappus umbrella for crisp readability on sunlit sky
        ctx.strokeStyle = `rgba(14, 138, 138, ${(d.alpha * 0.46).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        for (let k = -3; k <= 3; k++) {
          const a = -Math.PI / 2 + k * 0.28;
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.18);
          ctx.lineTo(Math.cos(a) * s * 0.98, -s * 0.18 + Math.sin(a) * s * 0.98);
          ctx.stroke();
        }
        ctx.strokeStyle = `rgba(255, 255, 255, ${(d.alpha * 0.92).toFixed(3)})`;
        ctx.lineWidth = 0.55;
        for (let k = -3; k <= 3; k++) {
          const a = -Math.PI / 2 + k * 0.28;
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.18);
          ctx.lineTo(Math.cos(a) * s * 0.92, -s * 0.18 + Math.sin(a) * s * 0.92);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, s * 0.85, 1.35, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180, 148, 86, ${(d.alpha * 0.75).toFixed(3)})`;
        ctx.fill();
        ctx.restore();
      }

      // 5. Crisp summer green/jade leaves sailing on warm breeze
      for (let i = 0; i < summerLeaves.length; i++) {
        const l = summerLeaves[i];
        if (advance) {
          l.x += l.vx + breeze * 0.55;
          l.y += l.vy + Math.sin(tick * 0.018 + l.swayPhase) * 0.35;
          l.angle += l.spin;
          l.flip += l.flipSpeed;
          if (l.x > width + 28) {
            l.x = -24;
            l.y = Math.random() * height;
          }
          if (l.y > height + 28) {
            l.y = -24;
            l.x = Math.random() * width;
          }
        }
        const [r, g, b] = l.rgb;
        const s = l.size;
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.angle);
        ctx.scale(1, 0.5 + 0.5 * Math.abs(Math.cos(l.flip)));
        ctx.beginPath();
        ctx.moveTo(-s, 0);
        ctx.quadraticCurveTo(0, -s * 0.62, s, 0);
        ctx.quadraticCurveTo(0, s * 0.62, -s, 0);
        ctx.closePath();
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${l.alpha.toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 255, 255, ${(l.alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.moveTo(-s * 0.85, 0);
        ctx.lineTo(s * 0.82, 0);
        ctx.stroke();
        ctx.restore();
      }
    }

    /* Autumn — Tumbling Japanese Maple (Momiji) & Golden Ginkgo Leaves */
    function drawAutumnLeaf(l) {
      const s = l.size;
      const [r, g, b] = l.rgb;
      const scaleY = 0.42 + 0.58 * Math.abs(Math.cos(l.flip));

      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.angle);
      ctx.scale(1, scaleY);

      if (l.kind === "maple") {
        // 5-lobed pointed Japanese maple silhouette
        ctx.beginPath();
        ctx.moveTo(0, -s * 1.05);
        ctx.lineTo(s * 0.22, -s * 0.42);
        ctx.lineTo(s * 0.78, -s * 0.62);
        ctx.lineTo(s * 0.44, -s * 0.08);
        ctx.lineTo(s * 0.92, s * 0.16);
        ctx.lineTo(s * 0.34, s * 0.32);
        ctx.lineTo(s * 0.46, s * 0.72);
        ctx.lineTo(0, s * 0.42);
        ctx.lineTo(-s * 0.46, s * 0.72);
        ctx.lineTo(-s * 0.34, s * 0.32);
        ctx.lineTo(-s * 0.92, s * 0.16);
        ctx.lineTo(-s * 0.44, -s * 0.08);
        ctx.lineTo(-s * 0.78, -s * 0.62);
        ctx.lineTo(-s * 0.22, -s * 0.42);
        ctx.closePath();

        const grad = ctx.createRadialGradient(0, 0, s * 0.1, 0, 0, s);
        grad.addColorStop(0, `rgba(${Math.min(255, r + 32)}, ${Math.min(255, g + 34)}, ${b}, ${l.alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${(l.alpha * 0.92).toFixed(3)})`);
        ctx.fillStyle = grad;
        ctx.fill();

        // Stem & delicate center vein
        ctx.strokeStyle = `rgba(${Math.max(0, r - 45)}, ${Math.max(0, g - 28)}, ${Math.max(0, b - 18)}, ${(l.alpha * 0.72).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.96);
        ctx.lineTo(0, -s * 0.72);
        ctx.stroke();
      } else {
        // Fan-shaped Ginkgo biloba leaf with top cleft
        ctx.beginPath();
        ctx.moveTo(0, s * 0.56);
        ctx.quadraticCurveTo(s * 0.98, s * 0.12, s * 0.86, -s * 0.62);
        ctx.quadraticCurveTo(s * 0.42, -s * 0.96, s * 0.09, -s * 0.74);
        ctx.lineTo(0, -s * 0.36);
        ctx.lineTo(-s * 0.09, -s * 0.74);
        ctx.quadraticCurveTo(-s * 0.42, -s * 0.96, -s * 0.86, -s * 0.62);
        ctx.quadraticCurveTo(-s * 0.98, s * 0.12, 0, s * 0.56);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, s * 0.56, 0, -s * 0.88);
        grad.addColorStop(0, `rgba(${Math.max(0, r - 28)}, ${Math.max(0, g - 35)}, ${b}, ${(l.alpha * 0.88).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${Math.min(255, r + 18)}, ${Math.min(255, g + 22)}, ${Math.min(255, b + 16)}, ${l.alpha.toFixed(3)})`);
        ctx.fillStyle = grad;
        ctx.fill();

        // Slender petiole stem
        ctx.strokeStyle = `rgba(146, 86, 22, ${(l.alpha * 0.75).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.52);
        ctx.lineTo(0, s * 1.05);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawAutumn(advance) {
      const gust = Math.sin(tick * 0.0075) * 0.62 + Math.sin(tick * 0.017) * 0.22;

      // 1. Warm golden-hour diagonal sun-wash from upper-left
      ctx.save();
      const pulse = 0.82 + 0.18 * Math.sin(tick * 0.01);
      const grad = ctx.createLinearGradient(0, 0, width * 0.55, height * 0.75);
      grad.addColorStop(0, `rgba(255, 224, 148, ${(0.12 * pulse).toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(251, 180, 96, ${(0.05 * pulse).toFixed(3)})`);
      grad.addColorStop(1, "rgba(255, 232, 185, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // 2. Floating golden amber dust motes
      for (let i = 0; i < autumnMotes.length; i++) {
        const m = autumnMotes[i];
        if (advance) {
          m.x += m.vx + gust * 0.16;
          m.y += m.vy;
          if (m.x > width + 14) m.x = -14;
          if (m.x < -14) m.x = width + 14;
          if (m.y > height + 14) m.y = -14;
          if (m.y < -14) m.y = height + 14;
        }
        const glow = 0.4 + 0.6 * Math.sin(tick * m.speed + m.phase);
        const rg = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.2);
        rg.addColorStop(0, `rgba(245, 178, 56, ${(0.38 * glow).toFixed(3)})`);
        rg.addColorStop(1, "rgba(245, 178, 56, 0)");
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = rg;
        ctx.fill();
      }

      // 3. Tumbling Maple & Ginkgo leaves
      for (let i = 0; i < autumnLeaves.length; i++) {
        const l = autumnLeaves[i];
        if (advance) {
          const sway = Math.sin(tick * l.swaySpeed + l.swayPhase) * 0.58;
          l.x += l.vx + gust + sway;
          l.y += l.vy + Math.cos(tick * l.swaySpeed + l.swayPhase) * 0.18;
          l.angle += l.spin + gust * 0.006;
          l.flip += l.flipSpeed;

          if (mouse.active) {
            const dx = l.x - mouse.x;
            const dy = l.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 140) {
              const force = (1 - dist / 140) * 1.4;
              l.x += (dx / dist) * force;
              l.y += (dy / dist) * force;
              l.angle += force * 0.04;
            }
          }

          if (l.y > height + 28) {
            l.y = -24;
            l.x = Math.random() * width;
          }
          if (l.x > width + 32) l.x = -26;
          if (l.x < -32) l.x = width + 26;
        }
        drawAutumnLeaf(l);
      }
    }

    /* Winter — Multi-Depth Snowfall, 6-Pointed Dendrite Crystals & Frost Glints */
    function drawSnowCrystal(c) {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);

      const r = c.r;
      // Subtle glacier-blue outline for high crispness on bright frost sky + luminous white core
      for (let pass = 0; pass < 2; pass++) {
        ctx.strokeStyle =
          pass === 0
            ? `rgba(56, 128, 206, ${(c.alpha * 0.62).toFixed(3)})`
            : `rgba(255, 255, 255, ${(c.alpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = pass === 0 ? 1.75 : 0.85;
        ctx.lineCap = "round";

        for (let arm = 0; arm < 6; arm++) {
          ctx.save();
          ctx.rotate((Math.PI / 3) * arm);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, -r);
          // Upper chevron branch
          ctx.moveTo(0, -r * 0.62);
          ctx.lineTo(-r * 0.26, -r * 0.82);
          ctx.moveTo(0, -r * 0.62);
          ctx.lineTo(r * 0.26, -r * 0.82);
          // Inner chevron branch
          ctx.moveTo(0, -r * 0.34);
          ctx.lineTo(-r * 0.18, -r * 0.48);
          ctx.moveTo(0, -r * 0.34);
          ctx.lineTo(r * 0.18, -r * 0.48);
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    }

    function drawWinter(advance) {
      const wind = Math.sin(tick * 0.007) * 0.42;

      // 1. Twinkling diamond-dust frost sparkles
      for (let i = 0; i < winterGlints.length; i++) {
        const g = winterGlints[i];
        const tw = Math.max(0, Math.sin(tick * g.speed + g.phase));
        if (tw < 0.25) continue;
        const a = (tw - 0.25) / 0.75;
        const s = g.size * (0.55 + 0.45 * a);
        ctx.save();
        ctx.strokeStyle = `rgba(59, 130, 214, ${(0.34 * a).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(g.x - s, g.y);
        ctx.lineTo(g.x + s, g.y);
        ctx.moveTo(g.x, g.y - s);
        ctx.lineTo(g.x, g.y + s);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(g.x, g.y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.9 * a).toFixed(3)})`;
        ctx.fill();
        ctx.restore();
      }

      // 2. Soft multi-depth snow flurries
      for (let i = 0; i < winterFlurries.length; i++) {
        const f = winterFlurries[i];
        if (advance) {
          f.x += f.vx + wind + Math.sin(tick * f.swaySpeed + f.swayPhase) * 0.36;
          f.y += f.vy;

          if (mouse.active) {
            const dx = f.x - mouse.x;
            const dy = f.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 115) {
              const force = (1 - dist / 115) * 1.1;
              f.x += (dx / dist) * force;
              f.y += (dy / dist) * force * 0.5;
            }
          }

          if (f.y > height + 12) {
            f.y = -12;
            f.x = Math.random() * width;
          }
          if (f.x > width + 12) f.x = -12;
          if (f.x < -12) f.x = width + 12;
        }

        const rg = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.1);
        rg.addColorStop(0, `rgba(255, 255, 255, ${f.alpha.toFixed(3)})`);
        rg.addColorStop(
          0.55,
          f.icy
            ? `rgba(147, 197, 253, ${(f.alpha * 0.55).toFixed(3)})`
            : `rgba(219, 234, 254, ${(f.alpha * 0.5).toFixed(3)})`
        );
        rg.addColorStop(1, "rgba(186, 230, 253, 0)");
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = rg;
        ctx.fill();
      }

      // 3. Rotating 6-pointed geometric dendrite snow crystals
      for (let i = 0; i < winterCrystals.length; i++) {
        const c = winterCrystals[i];
        if (advance) {
          c.x += c.vx + wind * 0.8 + Math.sin(tick * 0.014 + c.swayPhase) * 0.32;
          c.y += c.vy;
          c.angle += c.spin;

          if (mouse.active) {
            const dx = c.x - mouse.x;
            const dy = c.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 130) {
              const force = (1 - dist / 130) * 1.15;
              c.x += (dx / dist) * force;
              c.y += (dy / dist) * force * 0.45;
              c.angle += force * 0.025;
            }
          }

          if (c.y > height + 24) {
            c.y = -24;
            c.x = Math.random() * width;
          }
          if (c.x > width + 24) c.x = -24;
          if (c.x < -24) c.x = width + 24;
        }
        drawSnowCrystal(c);
      }
    }

    function drawFrame(advance = true) {
      const theme = document.documentElement.getAttribute("data-theme") || "dark";
      ctx.clearRect(0, 0, width, height);

      if (advance) {
        tick += 1;
        if (theme === "dark") {
          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < -30) n.x = width + 30;
            if (n.x > width + 30) n.x = -30;
            if (n.y < -30) n.y = height + 30;
            if (n.y > height + 30) n.y = -30;
          }
        }
      }

      switch (theme) {
        case "spring":
          drawSpring(advance);
          break;
        case "summer":
          drawSummer(advance);
          break;
        case "autumn":
          drawAutumn(advance);
          break;
        case "winter":
          drawWinter(advance);
          break;
        default:
          drawStarryNight(advance);
          break;
      }
    }

    function loop() {
      if (!document.hidden) drawFrame(true);
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("themechange", () => {
      if (reducedMotion) drawFrame(false);
    });
    window.addEventListener("mousemove", (e) => {
      mouse.vx = mouse.active ? e.clientX - mouse.x : 0;
      mouse.vy = mouse.active ? e.clientY - mouse.y : 0;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      if (
        document.documentElement.getAttribute("data-theme") === "summer" &&
        tick - lastRippleAt > 18 &&
        summerRipples.length < 6
      ) {
        lastRippleAt = tick;
        summerRipples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.24 });
      }
    });
    window.addEventListener("mouseleave", () => {
      mouse.active = false;
      mouse.vx = 0;
      mouse.vy = 0;
    });

    resize();
    if (!reducedMotion) {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(loop);
    }
  }

  /* Boot */
  document.addEventListener("DOMContentLoaded", () => {
    renderChrome();
    initTheme();
    initAmbientMesh();

    document.querySelectorAll("#desktop-nav .nav-btn, #mobile-nav .nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-nav")));
    });

    document.getElementById("brand-link").addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("home");
    });

    document.getElementById("mobile-menu-btn").addEventListener("click", (e) => {
      const isOpen = document.getElementById("mobile-nav").classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (state.lightboxIndex === -1) return;
      if (e.key === "Escape") closeLightbox();
      if (state.lightboxIndex >= 0 && e.key === "ArrowLeft") stepLightbox(-1);
      if (state.lightboxIndex >= 0 && e.key === "ArrowRight") stepLightbox(1);
    });

    window.addEventListener("hashchange", () => {
      const hashPage = window.location.hash.replace("#", "") || "home";
      if (hashPage !== state.page) navigateTo(hashPage, false);
    });

    const initialHash = window.location.hash.replace("#", "") || "home";
    navigateTo(initialHash, false);
  });
})();
