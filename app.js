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
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    institution:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-4a3 3 0 0 1 6 0v4"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 10v6"/><path d="M9 7.5h.01"/><path d="M12.5 10h2a3 3 0 0 1 0 6h-2z"/></svg>',
    researchgate:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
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
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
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
      <div>
        <div class="profile-name">${escapeHtml(p.name)}</div>
        <p class="profile-role">${escapeHtml(p.role)}<br/>${escapeHtml(p.affiliation)}</p>
        <ul class="profile-focus-list">
          ${p.focusTags.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ul>
        <ul class="profile-meta-list">
          <li class="profile-meta-item">${ICONS.location}<span>${escapeHtml(p.location)}</span></li>
          <li class="profile-meta-item">${ICONS.institution}<span>${escapeHtml(p.institutionShort)}</span></li>
          <li class="profile-meta-item">
            ${ICONS.email}
            <button type="button" class="copy-email-btn" id="copy-email-btn" title="Click to copy email" style="word-break: break-all;">
              <span>${escapeHtml(p.email)}</span>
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
    const recentNews = data.news.slice(0, 3);
    return `
      <section class="page-section">
        <div class="hero-banner">
          <p class="hero-eyebrow">${escapeHtml(data.hero.eyebrow)}</p>
          <h1 class="hero-title">${escapeHtml(data.hero.title)}</h1>
          <p class="hero-subtitle">${escapeHtml(data.hero.subtitle)}</p>
        </div>

        <div class="content-block prose">
          ${data.about.map((para) => `<p>${para}</p>`).join("")}
        </div>

        <div class="content-block">
          <h2 class="section-heading">Research Vision</h2>
          <div class="prose"><p>${escapeHtml(data.researchVision)}</p></div>
        </div>

        <div class="content-block">
          <h2 class="section-heading">
            <span>Research Themes</span>
            <button type="button" class="section-link" data-nav="research">Explore details →</button>
          </h2>
          <div class="themes-grid">
            ${data.researchThemes
              .map(
                (t) => `
              <button type="button" class="theme-card" data-nav="research">
                <span class="theme-num">${escapeHtml(t.number)}</span>
                <h3 class="theme-title">${escapeHtml(t.title)}</h3>
                <p class="theme-desc">${escapeHtml(t.shortDesc)}</p>
              </button>`
              )
              .join("")}
          </div>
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
                <ul class="honors-list">
                  ${data.appointments
                    .map(
                      (a) => `
                    <li class="honor-item">
                      <span class="honor-title">${escapeHtml(a.title)}</span>
                      <span class="honor-year">${escapeHtml(a.year)}</span>
                    </li>`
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
                <ul class="honors-list">
                  ${data.education
                    .map(
                      (e) => `
                    <li class="honor-item">
                      <span class="honor-title">${escapeHtml(e.title)}</span>
                      <span class="honor-year">${escapeHtml(e.year)}</span>
                    </li>`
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
                <ul class="honors-list">
                  ${data.service
                    .map(
                      (s) => `
                    <li class="honor-item">
                      <span class="honor-title">${escapeHtml(s.title)}</span>
                      <span class="honor-year">${escapeHtml(s.year)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : ""
        }

        ${
          data.honors && data.honors.length
            ? `<div class="content-block">
                <h2 class="section-heading">Selected Honors</h2>
                <ul class="honors-list">
                  ${data.honors
                    .map(
                      (h) => `
                    <li class="honor-item">
                      <span class="honor-title">${escapeHtml(h.title)}</span>
                      <span class="honor-year">${escapeHtml(h.year)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : ""
        }

        <div class="content-block">
          <h2 class="section-heading">
            <span>Recent News</span>
            <button type="button" class="section-link" data-nav="news">All news →</button>
          </h2>
          <ul class="news-list">
            ${recentNews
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
        </div>
      </section>
    `;
  }

  function renderResearch() {
    return `
      <section class="page-section">
        <h1 class="page-title">Research</h1>
        <p class="page-lead">${escapeHtml(data.researchPageIntro.lead)}</p>

        <figure class="editorial-figure">
          <img src="${escapeHtml(data.researchPageIntro.featuredImage)}" alt="Research framework diagram" class="${data.researchPageIntro.isDiagram ? "diagram-img" : ""}" />
          <figcaption>${escapeHtml(data.researchPageIntro.featuredCaption)}</figcaption>
        </figure>

        <div class="pillar-list">
          ${data.researchThemes
            .map((t) => {
              const related = t.representativePubIds
                .map((id) => data.publications.find((p) => p.id === id))
                .filter(Boolean);
              const galleryIdx = t.figure
                ? data.gallery.findIndex((g) => g.src === t.figure)
                : -1;
              return `
                <article class="pillar-card">
                  <div class="pillar-header">
                    <span class="theme-num">${escapeHtml(t.number)}</span>
                    <h2 class="pillar-title">${escapeHtml(t.title)}</h2>
                  </div>
                  <p class="pillar-desc">${escapeHtml(t.detailDesc)}</p>
                  ${
                    t.figure
                      ? `<figure class="editorial-figure pillar-figure${galleryIdx >= 0 ? " is-clickable" : ""}"${galleryIdx >= 0 ? ` data-gallery-idx="${galleryIdx}" role="button" tabindex="0" title="Click to inspect full diagram"` : ""}>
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
        <p class="page-lead">Showing ${filtered.length} of ${data.publications.length} works († indicates corresponding author; 15 SCI papers as first or corresponding author, 12 in JCR Q1 Top journals).</p>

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
        <p class="page-lead">Numerical modeling frameworks, THM simulation animations, and academic highlights. Click any item to inspect in full view.</p>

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
      if (el.tagName !== "BUTTON") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openLightbox(Number(el.getAttribute("data-gallery-idx")));
          }
        });
      }
    });
  }

  /* Lightbox */
  function openLightbox(index) {
    state.lightboxIndex = index;
    updateLightbox();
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
      if (state.lightboxIndex < 0) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    window.addEventListener("hashchange", () => {
      const hashPage = window.location.hash.replace("#", "") || "home";
      if (hashPage !== state.page) navigateTo(hashPage, false);
    });

    const initialHash = window.location.hash.replace("#", "") || "home";
    navigateTo(initialHash, false);
  });
})();
