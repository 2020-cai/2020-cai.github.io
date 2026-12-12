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
    moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
  };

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

  /* Theme (Default: Starry Night dark mode) */
  const THEME_STORAGE_KEY = "academic-site-theme-v2";

  function initTheme() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    const theme = saved || "dark";
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to starry night mode"
      );
      btn.title = theme === "dark" ? "Switch to light mode" : "Switch to starry night mode";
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

        <figure class="editorial-figure pillar-figure is-clickable" data-zoom-src="${escapeHtml(data.researchPageIntro.featuredImage)}" data-zoom-title="Fully Coupled THM–FDEM Framework" data-zoom-caption="${escapeHtml(data.researchPageIntro.featuredCaption)}" role="button" tabindex="0" title="Click to inspect full diagram">
          <img src="${escapeHtml(data.researchPageIntro.featuredImage)}" alt="Research framework diagram" class="${data.researchPageIntro.isDiagram ? "diagram-img" : ""}" />
          <figcaption>${escapeHtml(data.researchPageIntro.featuredCaption)}</figcaption>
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
                      ? `<figure class="editorial-figure pillar-figure is-clickable" data-zoom-src="${escapeHtml(t.figure)}" data-zoom-title="${escapeHtml(t.title)}" data-zoom-caption="${escapeHtml(t.figureCaption || "")}" role="button" tabindex="0" title="Click to inspect full diagram">
                          <img src="${escapeHtml(t.figure)}" alt="${escapeHtml(t.title)}" class="diagram-img" loading="lazy" />
                          ${t.figureCaption ? `<figcaption>${escapeHtml(t.figureCaption)}</figcaption>` : ""}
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
        <p class="page-lead gallery-lead">Multiphysics FDEM animations (FSI, TM, HM, and TH coupling). Select any item to zoom.</p>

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
    renderCurrentPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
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
    document.getElementById("lightbox-caption").textContent = caption;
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
    document.getElementById("lightbox-caption").textContent = item.caption;
  }

  function stepLightbox(delta) {
    if (state.lightboxIndex < 0) return;
    const len = data.gallery.length;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightbox();
  }

  /* Interactive 60fps THM & Hydraulic Fracture Propagation Overlay on Hero Banner */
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
      // Cold hydraulic fracture branches (cyan -> emerald)
      { kind: "cold", delay: 0.04, pts: [[0.688, 0.745], [0.695, 0.695], [0.703, 0.640], [0.698, 0.578]] },
      { kind: "cold", delay: 0.14, pts: [[0.790, 0.795], [0.806, 0.742], [0.830, 0.705], [0.865, 0.682]] },
      { kind: "cold", delay: 0.08, pts: [[0.688, 0.745], [0.665, 0.768], [0.640, 0.810], [0.605, 0.868], [0.580, 0.905]] },
      { kind: "cold", delay: 0.16, pts: [[0.692, 0.840], [0.678, 0.890], [0.672, 0.942], [0.652, 0.978]] },
      { kind: "cold", delay: 0.00, pts: [[0.645, 0.815], [0.678, 0.822], [0.712, 0.792], [0.735, 0.768]] },
      // Thermal / geothermal fracture branches (amber-gold shifting with THM cooling front)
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
        ox = cw - drawW; // matches background-position: right center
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
      const cycleSec = 10.5;
      const cycle = (elapsed % cycleSec) / cycleSec; // 0..1 continuous THM fracturing cycle
      const thermalWave = 0.5 - 0.5 * Math.cos(elapsed * 0.55); // smooth 0..1 cold-to-hot thermal exchange

      const { drawW, drawH, ox, oy } = getTransform();
      const toXY = (u, v) => [ox + u * drawW, oy + v * drawH];

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, ox, oy, drawW, drawH);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 1. Dynamic THM Thermal Drawdown & Geothermal Heat Exchange Field
      const [cx, cy] = toXY(0.675, 0.805);
      const coldR = drawW * (0.095 + 0.055 * thermalWave);
      const coldGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coldR);
      coldGrad.addColorStop(0, `rgba(48, 224, 245, ${(0.18 + 0.14 * thermalWave).toFixed(3)})`);
      coldGrad.addColorStop(0.55, `rgba(34, 211, 185, ${(0.09 + 0.06 * thermalWave).toFixed(3)})`);
      coldGrad.addColorStop(1, "rgba(34, 211, 238, 0)");
      ctx.fillStyle = coldGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coldR, 0, Math.PI * 2);
      ctx.fill();

      const [hx, hy] = toXY(0.768, 0.795);
      const hotIntensity = 1 - thermalWave * 0.45;
      const hotR = drawW * (0.115 + 0.025 * Math.sin(elapsed * 0.9));
      const hotGrad = ctx.createRadialGradient(hx, hy, 0, hx, hy, hotR);
      hotGrad.addColorStop(0, `rgba(255, 166, 48, ${(0.22 * hotIntensity).toFixed(3)})`);
      hotGrad.addColorStop(0.55, `rgba(245, 118, 24, ${(0.11 * hotIntensity).toFixed(3)})`);
      hotGrad.addColorStop(1, "rgba(245, 118, 24, 0)");
      ctx.fillStyle = hotGrad;
      ctx.beginPath();
      ctx.arc(hx, hy, hotR, 0, Math.PI * 2);
      ctx.fill();

      // 2. Subtle Breathing Aurora Shimmer over Surface Plant
      const [ax, ay] = toXY(0.79, 0.09);
      const aPulse = 0.5 + 0.5 * Math.sin(elapsed * 0.8);
      const aGrad = ctx.createRadialGradient(ax, ay, 0, ax, ay, drawW * 0.17);
      aGrad.addColorStop(0, `rgba(52, 245, 197, ${(0.1 + 0.08 * aPulse).toFixed(3)})`);
      aGrad.addColorStop(0.55, `rgba(168, 85, 247, ${(0.05 + 0.04 * (1 - aPulse)).toFixed(3)})`);
      aGrad.addColorStop(1, "rgba(52, 245, 197, 0)");
      ctx.fillStyle = aGrad;
      ctx.beginPath();
      ctx.arc(ax, ay, drawW * 0.17, 0, Math.PI * 2);
      ctx.fill();

      // 3. Hydraulic & Thermal Fracture Propagation + Bright Crack Tips
      // Growth phase: 0.0 -> 0.58; Hold/flow phase: 0.58 -> 0.86; Soft fade reset: 0.86 -> 1.0
      const cycleFade = cycle > 0.86 ? Math.max(0, 1 - (cycle - 0.86) / 0.14) : 1;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let i = 0; i < FRACTURES.length; i++) {
        const f = FRACTURES[i];
        const localT = (cycle - f.delay) / 0.52;
        if (localT <= 0) continue;
        const frac = Math.min(1, localT);
        const isGrowing = localT > 0.04 && localT < 0.98;

        // Smooth THM color shift: cold fractures stay vibrant cyan-emerald; hot fractures shift amber -> warm cyan-gold as cooling sweeps
        const isCold = f.kind === "cold";
        const glowColor = isCold
          ? `rgba(56, 232, 255, ${(0.52 * cycleFade).toFixed(3)})`
          : `rgba(${Math.round(255 - 80 * thermalWave)}, ${Math.round(168 + 52 * thermalWave)}, ${Math.round(52 + 125 * thermalWave)}, ${(0.5 * cycleFade).toFixed(3)})`;
        const coreColor = isCold
          ? `rgba(210, 252, 255, ${(0.78 * cycleFade).toFixed(3)})`
          : `rgba(255, 236, 185, ${(0.72 * cycleFade).toFixed(3)})`;

        ctx.lineWidth = Math.max(3.5, drawW * 0.0042);
        ctx.strokeStyle = glowColor;
        drawPartialPolyline(f.pts, frac, toXY);

        ctx.lineWidth = Math.max(1.3, drawW * 0.0015);
        ctx.strokeStyle = coreColor;
        const tip = drawPartialPolyline(f.pts, frac, toXY);

        // Bright moving crack-tip stress hotspot while propagating
        if (tip && isGrowing) {
          const tipR = Math.max(7, drawW * 0.011);
          const tipGrad = ctx.createRadialGradient(tip[0], tip[1], 0, tip[0], tip[1], tipR);
          tipGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
          tipGrad.addColorStop(0.4, isCold ? "rgba(52, 245, 220, 0.65)" : "rgba(255, 190, 64, 0.65)");
          tipGrad.addColorStop(1, "rgba(52, 245, 220, 0)");
          ctx.fillStyle = tipGrad;
          ctx.beginPath();
          ctx.arc(tip[0], tip[1], tipR, 0, Math.PI * 2);
          ctx.fill();

          // Occasional subtle micro-seismic Acoustic Emission (AE) pulse ring at propagating tip
          if (now - lastRingSpawn > 520 && Math.random() < 0.08) {
            aeRings.push({
              x: tip[0],
              y: tip[1],
              r: 2,
              maxR: Math.max(16, drawW * 0.022),
              isCold,
              life: 0
            });
            lastRingSpawn = now;
          }
        }
      }

      // Draw & update micro-seismic AE rings
      for (let i = aeRings.length - 1; i >= 0; i--) {
        const ring = aeRings[i];
        ring.life += 0.032;
        ring.r = 2 + (ring.maxR - 2) * ring.life;
        const a = Math.max(0, (1 - ring.life) * 0.58);
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = ring.isCold
          ? `rgba(110, 245, 255, ${a.toFixed(3)})`
          : `rgba(255, 200, 96, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.stroke();
        if (ring.life >= 1) aeRings.splice(i, 1);
      }

      // 4. Cold Fluid Particles Descending Injection Well (Left Borehole)
      const injCount = 12;
      for (let i = 0; i < injCount; i++) {
        const t = ((elapsed * 0.22) + i / injCount) % 1;
        const [u, v] = samplePolyline(INJ_WELL, t);
        const [px, py] = toXY(u, v);
        const edgeFade = Math.sin(t * Math.PI);
        const pr = Math.max(3.2, drawW * 0.0045);
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pr * 2.2);
        pGrad.addColorStop(0, `rgba(215, 253, 255, ${(0.92 * edgeFade).toFixed(3)})`);
        pGrad.addColorStop(0.45, `rgba(56, 224, 255, ${(0.55 * edgeFade).toFixed(3)})`);
        pGrad.addColorStop(1, "rgba(56, 224, 255, 0)");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, pr * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Heated Geothermal Fluid / Steam Rising Production Well (Right Borehole)
      const prodCount = 11;
      for (let i = 0; i < prodCount; i++) {
        const t = ((elapsed * 0.2) + i / prodCount) % 1;
        const [u, v] = samplePolyline(PROD_WELL, t);
        const [px, py] = toXY(u, v);
        const edgeFade = Math.sin(t * Math.PI);
        const pr = Math.max(3.2, drawW * 0.0045);
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pr * 2.3);
        pGrad.addColorStop(0, `rgba(255, 244, 200, ${(0.92 * edgeFade).toFixed(3)})`);
        pGrad.addColorStop(0.45, `rgba(255, 162, 48, ${(0.58 * edgeFade).toFixed(3)})`);
        pGrad.addColorStop(1, "rgba(255, 140, 32, 0)");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, pr * 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // 6. Clean left-side dark scrim so overlaid headline text always reads effortlessly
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
    let rafId = null;
    let tick = 0;
    let nextMeteorAt = 35;
    const mouse = { x: -9999, y: -9999, active: false };

    const STAR_PALETTE = [
      [240, 252, 255], // crisp arctic white
      [167, 243, 208], // aurora emerald starlight
      [125, 211, 252], // glacier cyan star
      [216, 180, 254], // high-altitude aurora violet
      [224, 242, 254]  // pale sky star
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
      // Seed 2 initial meteors staggered right away so the sky feels alive immediately
      spawnMeteor();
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

    function drawLightMesh() {
      const maxEdge = 175;
      const maxTri = 138;
      const maxMouse = 195;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dab = Math.hypot(a.x - b.x, a.y - b.y);
          if (dab > maxTri) continue;
          for (let k = j + 1; k < nodes.length; k++) {
            const c = nodes[k];
            const dac = Math.hypot(a.x - c.x, a.y - c.y);
            if (dac > maxTri) continue;
            const dbc = Math.hypot(b.x - c.x, b.y - c.y);
            if (dbc > maxTri) continue;
            const factor = 1 - Math.max(dab, dac, dbc) / maxTri;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.lineTo(c.x, c.y);
            ctx.closePath();
            ctx.fillStyle = `rgba(31, 138, 125, ${(0.042 * factor).toFixed(4)})`;
            ctx.fill();
          }
        }
      }

      ctx.lineWidth = 0.85;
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
            ctx.strokeStyle = `rgba(27, 79, 120, ${alpha.toFixed(3)})`;
            ctx.stroke();
          }
        }
      }

      if (mouse.active) {
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dm = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (dm < maxMouse) {
            const alpha = (1 - dm / maxMouse) * 0.28;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(31, 138, 125, ${alpha.toFixed(3)})`;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const nearMouse = mouse.active && Math.hypot(n.x - mouse.x, n.y - mouse.y) < maxMouse;
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearMouse ? n.r + 0.9 : n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.accent || nearMouse ? "rgba(31, 138, 125, 0.42)" : "rgba(23, 48, 66, 0.24)";
        ctx.fill();
      }
    }

    function drawFrame(advance = true) {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.clearRect(0, 0, width, height);

      if (advance) {
        tick += 1;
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

      if (isDark) {
        drawStarryNight(advance);
      } else {
        drawLightMesh();
      }
    }

    function loop() {
      if (!document.hidden) drawFrame(true);
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    });
    window.addEventListener("mouseleave", () => {
      mouse.active = false;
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

    document.getElementById("theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      applyTheme(current === "dark" ? "light" : "dark");
    });

    document.getElementById("mobile-menu-btn").addEventListener("click", () => {
      document.getElementById("mobile-nav").classList.toggle("open");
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
