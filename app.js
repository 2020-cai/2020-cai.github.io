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
      '<svg viewBox="0 0 384 512" fill="currentColor" aria-hidden="true"><path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"/></svg>',
    institution:
      '<svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M243.4 2.6l-224 96c-14 6-21.8 21-18.7 35.8S16.8 160 32 160v8c0 13.3 10.7 24 24 24H456c13.3 0 24-10.7 24-24v-8c15.2 0 28.3-10.7 31.3-25.6s-4.8-29.9-18.7-35.8l-224-96c-8-3.4-17.2-3.4-25.2 0zM128 224H64V420.3c-.6 .3-1.2 .7-1.8 1.1l-48 32c-11.7 7.8-17 22.4-12.9 35.9S17.9 512 32 512H480c14.1 0 26.5-9.2 30.6-22.7s-1.1-28.1-12.9-35.9l-48-32c-.6-.4-1.2-.7-1.8-1.1V224H384V416H344V224H280V416H232V224H168V416H128V224zM256 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"/></svg>',
    email:
      '<svg viewBox="0 0 512 512" fill="currentColor" aria-hidden="true"><path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"/></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"/></svg>',
    researchgate:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="4.5" fill="currentColor"/><text x="4.2" y="18.2" font-family="Georgia, Times New Roman, serif" font-size="13.5" font-weight="700" fill="var(--bg)">R</text><text x="13.5" y="11.2" font-family="Georgia, Times New Roman, serif" font-size="8.2" font-weight="700" fill="var(--bg)">G</text></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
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

  /* Theme */
  function initTheme() {
    const saved = localStorage.getItem("academic-site-theme");
    const theme = saved || "light";
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("academic-site-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  /* Header & Sidebar */
  function renderChrome() {
    document.title = data.profile.siteTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", data.profile.metaDescription);

    document.getElementById("brand-link").textContent = data.profile.name;
    document.getElementById(
      "footer-copy"
    ).textContent = `© ${new Date().getFullYear()} ${data.profile.name}. Hosted on GitHub Pages.`;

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
        <ul class="profile-focus-list">
          ${p.focusTags.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
        <ul class="profile-meta-list">
          <li class="profile-meta-item">${ICONS.location}<span>${escapeHtml(p.location)}</span></li>
          <li class="profile-meta-item">${ICONS.institution}<span>${escapeHtml(p.institutionShort)}</span></li>
          <li class="profile-meta-item">
            ${ICONS.email}
            <button type="button" class="copy-email-btn" id="copy-email-btn" title="${escapeHtml(p.email)} (click to copy)">
              <span>Email</span>
            </button>
          </li>
          ${p.links
            .map(
              (l) => `
            <li class="profile-meta-item">
              ${ICONS[l.icon] || ICONS.researchgate}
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
  function renderHome() {
    const heroBg = data.hero.image
      ? ` style="background-image: linear-gradient(90deg, rgba(16, 57, 73, 0.78) 0%, rgba(16, 57, 73, 0.48) 52%, rgba(16, 57, 73, 0.14) 100%), url('${escapeHtml(data.hero.image)}');"`
      : "";
    return `
      <section class="page-section home-section">
        <div class="hero-banner"${heroBg}>
          <div class="hero-content">
            <h1 class="hero-title">${escapeHtml(data.hero.title)}</h1>
            <p class="hero-subtitle">${escapeHtml(data.hero.subtitle)}</p>
          </div>
        </div>

        <div class="content-block home-bio prose">
          ${data.about.map((para) => `<p>${para}</p>`).join("")}
        </div>

        <div class="content-block">
          <h2 class="section-heading">Research Vision</h2>
          <div class="home-vision prose"><p>${escapeHtml(data.researchVision)}</p></div>
        </div>

        <div class="content-block">
          <h2 class="section-heading">Research Themes</h2>
          <ol class="home-theme-list">
            ${data.researchThemes
              .map((t) => `<li>${escapeHtml(t.title)}</li>`)
              .join("")}
          </ol>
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
                <ul class="home-bullets">
                  ${data.appointments
                    .map(
                      (a) =>
                        `<li><strong>${escapeHtml(a.year)}</strong> — ${escapeHtml(a.title)}</li>`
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
                <ul class="home-bullets">
                  ${data.education
                    .map(
                      (e) =>
                        `<li><strong>${escapeHtml(e.year)}</strong> — ${escapeHtml(e.title)}</li>`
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
                <ul class="home-bullets">
                  ${data.service
                    .map(
                      (s) =>
                        `<li><strong>${escapeHtml(s.year)}</strong> — ${escapeHtml(s.title)}</li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : ""
        }

        <div class="home-quick-links">
          <button type="button" class="quick-link-btn" data-nav="research">Research</button>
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
        <h1 class="page-title">Research</h1>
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
    const years = ["All", ...Array.from(new Set(data.publications.map((p) => String(p.year)))).sort((a, b) => b - a)];
    const types = ["All", "First / Corr.", ...Array.from(new Set(data.publications.map((p) => p.type)))];

    const q = state.pubQuery.trim().toLowerCase();
    const filtered = data.publications.filter((p) => {
      if (state.pubYear !== "All" && String(p.year) !== state.pubYear) return false;
      if (state.pubType === "First / Corr." && !p.firstOrCorr) return false;
      if (state.pubType !== "All" && state.pubType !== "First / Corr." && p.type !== state.pubType) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.authors.toLowerCase().includes(q) ||
        p.venue.toLowerCase().includes(q)
      );
    });

    const grouped = {};
    filtered.forEach((p) => {
      if (!grouped[p.year]) grouped[p.year] = [];
      grouped[p.year].push(p);
    });
    const sortedYears = Object.keys(grouped).sort((a, b) => b - a);

    return `
      <section class="page-section">
        <h1 class="page-title">Publications &amp; Patents</h1>

        <div class="filter-bar">
          <input
            id="pub-search"
            type="search"
            class="search-input"
            placeholder="Search by title, author, or venue..."
            value="${escapeHtml(state.pubQuery)}"
          />
          <div class="pill-group" aria-label="Filter by year">
            ${years
              .map(
                (y) =>
                  `<button type="button" class="filter-pill ${state.pubYear === y ? "active" : ""}" data-pub-year="${y}">${y}</button>`
              )
              .join("")}
          </div>
          <div class="pill-group" aria-label="Filter by type">
            ${types
              .map(
                (tp) =>
                  `<button type="button" class="filter-pill ${state.pubType === tp ? "active" : ""}" data-pub-type="${tp}">${tp}</button>`
              )
              .join("")}
          </div>
        </div>

        ${
          sortedYears.length === 0
            ? `<div class="empty-state">No publications match your current filter.</div>`
            : sortedYears
                .map(
                  (year) => `
              <div class="pub-year-group">
                <h2 class="pub-year-heading">${year} (${grouped[year].length})</h2>
                ${grouped[year]
                  .map((pub) => {
                    const activeDrawer = state.openPubDrawer[pub.id] || null;
                    return `
                    <article class="pub-item">
                      <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
                      <p class="pub-authors">${highlightAuthor(pub.authors)}</p>
                      <div class="pub-venue-row">
                        <span class="pub-venue">${escapeHtml(pub.venue)}</span>
                        <span>· ${escapeHtml(pub.volumeInfo)}</span>
                        ${pub.note ? `<span class="badge">${escapeHtml(pub.note)}</span>` : ""}
                      </div>
                      <div class="pub-actions">
                        ${pub.doiUrl ? `<a class="action-btn" href="${escapeHtml(pub.doiUrl)}" target="_blank" rel="noopener noreferrer">DOI / Paper</a>` : ""}
                        ${pub.pdfUrl ? `<a class="action-btn" href="${escapeHtml(pub.pdfUrl)}" target="_blank" rel="noopener noreferrer">PDF</a>` : ""}
                        ${pub.codeUrl ? `<a class="action-btn" href="${escapeHtml(pub.codeUrl)}" target="_blank" rel="noopener noreferrer">Code</a>` : ""}
                        <button type="button" class="action-btn" data-pub-drawer="${pub.id}:abstract">
                          ${activeDrawer === "abstract" ? "Hide Abstract" : "Abstract"}
                        </button>
                        <button type="button" class="action-btn" data-pub-drawer="${pub.id}:bibtex">
                          ${activeDrawer === "bibtex" ? "Hide BibTeX" : "Cite (BibTeX)"}
                        </button>
                      </div>
                      ${
                        activeDrawer === "abstract"
                          ? `<div class="pub-drawer">
                              <div class="drawer-header"><span>Abstract</span></div>
                              <div>${escapeHtml(pub.abstract)}</div>
                            </div>`
                          : ""
                      }
                      ${
                        activeDrawer === "bibtex"
                          ? `<div class="pub-drawer">
                              <div class="drawer-header">
                                <span>BibTeX Citation</span>
                                <button type="button" class="action-btn" data-copy-bib="${pub.id}">Copy BibTeX</button>
                              </div>
                              <pre>${escapeHtml(pub.bibtex)}</pre>
                            </div>`
                          : ""
                      }
                    </article>`;
                  })
                  .join("")}
              </div>`
                )
                .join("")
        }

        ${
          data.patents && data.patents.length
            ? `<div class="content-block" style="margin-top: 38px;">
                <h2 class="section-heading">Invention Patents (${data.patents.filter((pt) => pt.status === "Granted").length} Granted, ${data.patents.length} Total)</h2>
                <ul class="honors-list">
                  ${data.patents
                    .map(
                      (pt) => `
                    <li class="honor-item">
                      <span class="honor-title">
                        <strong>${escapeHtml(pt.title)}</strong><br/>
                        <span style="font-size:0.84rem;color:var(--ink-secondary)">${highlightAuthor(pt.inventors)} · ${escapeHtml(pt.region)} (${escapeHtml(pt.number)})</span>
                      </span>
                      <span class="honor-year">${escapeHtml(pt.status)}${pt.date && pt.date !== "Pending" ? ` · ${escapeHtml(pt.date)}` : ""}</span>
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

  function renderNews() {
    const categories = ["All", ...Array.from(new Set(data.news.map((n) => n.category)))];
    const items =
      state.newsCategory === "All"
        ? data.news
        : data.news.filter((n) => n.category === state.newsCategory);

    return `
      <section class="page-section">
        <h1 class="page-title">News</h1>
        <p class="page-lead">Updates on publications, awards, invited talks, and research milestones.</p>

        <div class="filter-bar">
          <div class="pill-group" aria-label="Filter news by category">
            ${categories
              .map(
                (cat) =>
                  `<button type="button" class="filter-pill ${state.newsCategory === cat ? "active" : ""}" data-news-cat="${cat}">${cat}</button>`
              )
              .join("")}
          </div>
        </div>

        <ul class="news-list">
          ${items
            .map(
              (n) => `
            <li class="news-row">
              <span class="news-date">${escapeHtml(n.date)}</span>
              <span class="news-cat">${escapeHtml(n.category)}</span>
              <span class="news-text">${n.text}</span>
            </li>`
            )
            .join("")}
        </ul>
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
        <h1 class="page-title">Gallery</h1>
        <p class="page-lead">Multiphysics simulation animations across thermo–mechanical (TM), hydro–mechanical (HM), and thermo–hydraulic (TH) coupling. Click any simulation to inspect in full view.</p>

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

  /* Boot */
  document.addEventListener("DOMContentLoaded", () => {
    renderChrome();
    initTheme();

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
