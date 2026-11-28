(() => {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const C = window.PORTFOLIO_COMPONENTS;
  const appMain = document.getElementById("appMain");
  const scrollLine = document.getElementById("scrollLine");
  const initialLoader = document.getElementById("initialLoader");
  const navToggle = document.getElementById("navToggle");
  const navList = document.getElementById("navList");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let savedHomeScroll = 0;
  let currentPath = normalizePath(window.location.pathname);
  let heroAnimationFrame = null;

  function normalizePath(path) {
    if (!path || path === "/index.html") return "/";
    const cleaned = path.replace(/\/+$/, "");
    return cleaned || "/";
  }

  /* ------------------------------------------------------------------------
     1. Initial Minimal Branded Loader (runs once on initial load)
     ------------------------------------------------------------------------ */
  if (initialLoader) {
    const dismissDelay = prefersReducedMotion ? 50 : 560;
    setTimeout(() => {
      initialLoader.classList.add("is-done");
      setTimeout(() => initialLoader.remove(), 380);
    }, dismissDelay);
  }

  /* ------------------------------------------------------------------------
     2. Scroll Progress & Back-to-Top
     ------------------------------------------------------------------------ */
  const updateScroll = () => {
    if (!scrollLine) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    scrollLine.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener("scroll", updateScroll, { passive: true });

  document.getElementById("backToTopBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Toggle & Active Link State
     ------------------------------------------------------------------------ */
  navToggle?.addEventListener("click", () => {
    const isOpen = navList?.classList.toggle("is-open") ?? false;
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  function updateActiveNav(path) {
    document.querySelectorAll(".nav-list a").forEach((a) => {
      const target = a.getAttribute("data-route");
      const isMatch =
        target === "/"
          ? path === "/"
          : path === target || path.startsWith(`${target}/`);
      a.classList.toggle("is-active", isMatch);
    });
  }

  /* ------------------------------------------------------------------------
     4. Page Views
     ------------------------------------------------------------------------ */
  function renderHomeView() {
    const p = DATA.profile;
    return `
      <!-- HERO SECTION -->
      <section class="hero" id="hero">
        <div class="hero-backdrop-word" aria-hidden="true">PORTFOLIO</div>

        <div class="container hero-grid">
          <div class="hero-left">
            <div class="handwriting-trigger">
              <span class="handwritten-greeting reveal-handwriting">${p.greeting}</span>
            </div>
            <h1 class="hero-name reveal-up" style="--delay:0.06s">${p.name}</h1>
            <p class="hero-designation reveal-up" style="--delay:0.12s">${p.designation}</p>
            <p class="hero-academic reveal-up" style="--delay:0.18s">${p.academicIdentity}</p>
            <p class="hero-intro reveal-up" style="--delay:0.24s">${p.intro}</p>
            <div class="hero-availability reveal-up" style="--delay:0.3s">
              <span class="red-dot" aria-hidden="true"></span>
              <span>${p.availability}</span>
            </div>
          </div>

          <div class="hero-portrait-col">
            <div class="portrait-red-aura" aria-hidden="true"></div>
            <div class="portrait-frame reveal-fade" id="portraitFrame">
              <img
                src="/assets/shreya-hero.jpg"
                alt="Shreya R. — Black-suit editorial portrait"
                class="portrait-img"
                id="portraitImg"
              />
              <div class="portrait-rim-overlay" id="portraitRimOverlay" aria-hidden="true"></div>
            </div>
          </div>

          <div class="hero-right">
            <ul class="hero-highlights">
              ${p.highlights
                .map(
                  (h, i) => `
                <li class="reveal-up" style="--delay:${0.14 + i * 0.07}s">
                  <a href="${h.route}" data-route="${h.route}" class="highlight-link">
                    <span class="circle-icon" aria-hidden="true">${C.ICONS[h.icon]}</span>
                    <span>${h.label}</span>
                  </a>
                </li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </section>

      <!-- SELECTED PROJECTS (6 Major Projects in Single Vertical Column) -->
      <section class="section projects-section" id="projects">
        <div class="container">
          <div class="section-head reveal-up">
            <h2 class="section-heading">SELECTED PROJECTS</h2>
            <a href="/projects" data-route="/projects" class="head-action">
              <span>PROJECTS</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div class="projects-stack">
            ${DATA.projects.map((proj, idx) => C.renderProjectCard(proj, idx)).join("")}
          </div>
        </div>
      </section>

      <!-- 3-COLUMN EDITORIAL ROW 1: TECHNICAL SKILLS | EDUCATION | ACHIEVEMENTS -->
      <section class="section editorial-band" id="overview-band-1">
        <div class="container editorial-3col">
          <!-- Column 1: Technical Skills -->
          <div class="editorial-col reveal-up">
            <div class="col-head">
              <h2 class="section-heading">TECHNICAL SKILLS</h2>
              <a href="/skills" data-route="/skills" class="col-more">Details →</a>
            </div>
            <div class="skills-compact-list">
              ${DATA.skillCategories.map((cat) => C.renderSkillCategory(cat, true)).join("")}
            </div>
          </div>

          <!-- Column 2: Education -->
          <div class="editorial-col reveal-up" style="--delay:0.08s">
            <div class="col-head">
              <h2 class="section-heading">EDUCATION</h2>
              <a href="/education" data-route="/education" class="col-more">Timeline →</a>
            </div>
            ${C.renderEducationTimeline(DATA.education)}
          </div>

          <!-- Column 3: Achievements -->
          <div class="editorial-col reveal-up" style="--delay:0.16s">
            <div class="col-head">
              <h2 class="section-heading">ACHIEVEMENTS</h2>
              <a href="/achievements" data-route="/achievements" class="col-more">View All →</a>
            </div>
            <div class="achievements-list">
              ${DATA.achievements.map((a) => C.renderAchievementCard(a)).join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- 3-COLUMN EDITORIAL ROW 2: RESEARCH PAPERS | CERTIFICATIONS | WORK PROCESS & INTERESTS -->
      <section class="section editorial-band" id="overview-band-2">
        <div class="container editorial-3col">
          <!-- Column 1: Research Papers -->
          <div class="editorial-col reveal-up">
            <div class="col-head">
              <h2 class="section-heading">RESEARCH PAPERS</h2>
              <a href="/research" data-route="/research" class="col-more">Read Papers →</a>
            </div>
            <div class="research-list">
              ${DATA.researchPapers.map((rp) => C.renderResearchCard(rp, false)).join("")}
            </div>
          </div>

          <!-- Column 2: Certifications & Training -->
          <div class="editorial-col reveal-up" style="--delay:0.08s">
            <div class="col-head">
              <h2 class="section-heading">CERTIFICATIONS &amp; TRAINING</h2>
              <a href="/certifications" data-route="/certifications" class="col-more">All 7 Groups →</a>
            </div>
            <ul class="cert-compact-list">
              ${DATA.certifications.map((grp) => C.renderCertificationCard(grp, true)).join("")}
            </ul>
          </div>

          <!-- Column 3: Work Process & Interests -->
          <div class="editorial-col reveal-up" style="--delay:0.16s">
            <h2 class="section-heading">WORK PROCESS</h2>
            <div class="process-timeline">
              ${DATA.workProcess
                .map(
                  (w) => `
                <div class="process-step">
                  <span class="step-num">${w.step}</span>
                  <span class="step-icon" aria-hidden="true">${C.ICONS[w.icon]}</span>
                  <div class="step-copy">
                    <h3>${w.title}</h3>
                    <p>${w.desc}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>

            <div class="interests-box">
              <span class="skill-cat-label">Interests</span>
              <div class="skill-tags">
                ${DATA.interests.map((it) => `<span>${it}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      ${C.renderContactFooter(DATA, false)}
    `;
  }

  function renderProjectsIndexView() {
    return `
      <section class="section page-top-pad">
        <div class="container">
          <div class="page-breadcrumb">
            <a href="/" data-route="/">← Back to Home</a>
            <span>/ PROJECTS</span>
          </div>
          <div class="page-header-block reveal-up">
            <span class="micro-red">PORTFOLIO ARCHIVE · 01–06</span>
            <h1 class="page-title">PROJECTS</h1>
            <p class="page-lead">
              Click any project row to open its dedicated architecture, problem statement, solution, and feature breakdown.
            </p>
          </div>
          <div class="projects-stack">
            ${DATA.projects.map((proj, idx) => C.renderProjectCard(proj, idx)).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderProjectDetailView(slug) {
    const idx = DATA.projects.findIndex((p) => p.slug === slug);
    if (idx === -1) return renderNotFoundView();
    const proj = DATA.projects[idx];
    const prevProj = DATA.projects[(idx - 1 + DATA.projects.length) % DATA.projects.length];
    const nextProj = DATA.projects[(idx + 1) % DATA.projects.length];

    return `
      <section class="section page-top-pad project-detail-page">
        <div class="container">
          <div class="page-breadcrumb">
            <a href="/" data-route="/" data-restore-scroll="true">← Back to Projects</a>
            <span>/ PROJECTS / ${proj.title}</span>
          </div>

          <header class="pd-header reveal-up">
            <span class="pd-number">${proj.number} · ${proj.category.toUpperCase()}</span>
            <h1 class="pd-title">${proj.title}</h1>
            <p class="pd-subtitle">${proj.subtitle}</p>
            <div class="pd-meta-strip">
              <span><strong>Role:</strong> ${proj.role}</span>
              <span><strong>Status:</strong> ${proj.status}</span>
            </div>
          </header>

          <div class="pd-hero-visual reveal-fade">
            ${C.renderProjectVisual(proj, true)}
            <div class="pd-visual-tabs" role="tablist">
              ${proj.visualTabs
                .map(
                  (tab, i) => `
                <button type="button" class="pd-tab ${i === 0 ? "is-active" : ""}" data-caption="${tab.caption}">
                  ${tab.label}
                </button>`
                )
                .join("")}
            </div>
            <p class="pd-visual-caption" id="pdVisualCaption">${proj.visualTabs[0].caption}</p>
          </div>

          <div class="pd-grid">
            <div class="pd-block reveal-up">
              <span class="micro-red">01 · OVERVIEW</span>
              <p>${proj.overview}</p>
            </div>
            <div class="pd-block reveal-up" style="--delay:0.06s">
              <span class="micro-red">02 · PROBLEM STATEMENT</span>
              <p>${proj.problem}</p>
            </div>
            <div class="pd-block reveal-up" style="--delay:0.12s">
              <span class="micro-red">03 · PROPOSED SOLUTION</span>
              <p>${proj.solution}</p>
            </div>
            <div class="pd-block reveal-up" style="--delay:0.18s">
              <span class="micro-red">04 · ROLE &amp; CONTRIBUTIONS</span>
              <p>${proj.contributions}</p>
            </div>
          </div>

          <div class="pd-two-col">
            <div class="pd-panel reveal-up">
              <h2 class="section-heading">KEY FEATURES &amp; ARCHITECTURE</h2>
              <ul class="pd-feature-list">
                ${proj.features.map((f) => `<li>${f}</li>`).join("")}
              </ul>
            </div>

            <div class="pd-panel reveal-up" style="--delay:0.1s">
              <h2 class="section-heading">TECHNOLOGIES &amp; TOOLS</h2>
              <div class="skill-tags pd-tags">
                ${proj.technologies.map((t) => `<span>${t}</span>`).join("")}
              </div>

              <div class="pd-learnings">
                <h3 class="micro-red">CHALLENGES &amp; LEARNINGS</h3>
                <p>${proj.learnings}</p>
              </div>
            </div>
          </div>

          <nav class="pd-pager" aria-label="Project navigation">
            <a href="/projects/${prevProj.slug}" data-route="/projects/${prevProj.slug}" class="pager-link">
              <small>← PREVIOUS PROJECT</small>
              <strong>${prevProj.number} · ${prevProj.title}</strong>
            </a>
            <a href="/projects" data-route="/projects" class="pager-center">ALL PROJECTS</a>
            <a href="/projects/${nextProj.slug}" data-route="/projects/${nextProj.slug}" class="pager-link pager-next">
              <small>NEXT PROJECT →</small>
              <strong>${nextProj.number} · ${nextProj.title}</strong>
            </a>
          </nav>
        </div>
      </section>
    `;
  }

  function renderSkillsView() {
    return `
      <section class="section page-top-pad">
        <div class="container">
          <div class="page-breadcrumb">
            <a href="/" data-route="/">← Back to Home</a>
            <span>/ SKILLS</span>
          </div>
          <div class="page-header-block reveal-up">
            <span class="micro-red">TECHNICAL CAPABILITIES</span>
            <h1 class="page-title">SKILLS &amp; INTERESTS</h1>
            <p class="page-lead">
              Core programming languages, AI/ML foundations, IoT hardware prototyping, development tools, and professional strengths from my resume.
            </p>
          </div>
          <div class="skills-page-grid">
            ${DATA.skillCategories
              .map(
                (cat, idx) => `
              <div class="cert-group-card reveal-up" style="--delay:${idx * 0.05}s">
                <h2 class="cert-group-title">${cat.title}</h2>
                <div class="skill-tags">
                  ${cat.items.map((item) => `<span>${item}</span>`).join("")}
                </div>
              </div>`
              )
              .join("")}
            <div class="cert-group-card reveal-up" style="--delay:0.35s">
              <h2 class="cert-group-title">Interests</h2>
              <div class="skill-tags">
                ${DATA.interests.map((item) => `<span>${item}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderEducationView() {
    return `
      <section class="section page-top-pad">
        <div class="container">
          <div class="page-breadcrumb">
            <a href="/" data-route="/">← Back to Home</a>
            <span>/ EDUCATION</span>
          </div>
          <div class="page-header-block reveal-up">
            <span class="micro-red">ACADEMIC TIMELINE</span>
            <h1 class="page-title">EDUCATION</h1>
          </div>
          <div class="edu-page-wrap reveal-up">
            ${C.renderEducationTimeline(DATA.education)}
          </div>
        </div>
      </section>
    `;
  }

  function renderAchievementsView() {
    return `
      <section class="section page-top-pad">
        <div class="container">
          <div class="page-breadcrumb">
            <a href="/" data-route="/">← Back to Home</a>
            <span>/ ACHIEVEMENTS</span>
          </div>
          <div class="page-header-block reveal-up">
            <span class="micro-red">RECOGNITION &amp; HACKATHONS</span>
            <h1 class="page-title">ACHIEVEMENTS</h1>
          </div>
          <div class="achievements-page-grid">
            ${DATA.achievements
              .map(
                (a, i) => `
              <div class="cert-group-card reveal-up" style="--delay:${i * 0.08}s">
                ${C.renderAchievementCard(a)}
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderCertificationsView() {
    const groups = DATA.certifications.map((g) => g.group);
    return `
      <section class="section page-top-pad">
        <div class="container">
          <div class="page-breadcrumb">
            <a href="/" data-route="/">← Back to Home</a>
            <span>/ CERTIFICATIONS</span>
          </div>
          <div class="page-header-block reveal-up">
            <span class="micro-red">VERIFIED CREDENTIALS &amp; TRAINING</span>
            <h1 class="page-title">CERTIFICATIONS &amp; TRAINING</h1>
          </div>

          <div class="cert-filter-bar reveal-up" id="certFilterBar">
            <button type="button" class="cert-filter-btn is-active" data-group="all">All</button>
            ${groups.map((g) => `<button type="button" class="cert-filter-btn" data-group="${g}">${g}</button>`).join("")}
          </div>

          <div class="cert-page-grid" id="certPageGrid">
            ${DATA.certifications.map((grp) => C.renderCertificationCard(grp, false)).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderResearchView(slug = null) {
    if (slug) {
      const paper = DATA.researchPapers.find((p) => p.slug === slug);
      if (!paper) return renderNotFoundView();
      return `
        <section class="section page-top-pad">
          <div class="container">
            <div class="page-breadcrumb">
              <a href="/research" data-route="/research">← Back to Research</a>
              <span>/ ${paper.number}</span>
            </div>
            <div class="pd-header reveal-up">
              <span class="pd-number">${paper.number}</span>
              <h1 class="pd-title">${paper.title}</h1>
              <p class="pd-subtitle">${paper.venue}</p>
            </div>
            <div class="pd-two-col">
              <div class="pd-panel reveal-up">
                <h2 class="section-heading">PUBLICATION DETAILS</h2>
                <p class="paper-detail-text">${paper.publication}</p>
                <p class="paper-detail-text"><strong>Publisher / Category:</strong> ${paper.publisher}</p>
                ${paper.isbn ? `<p class="isbn-line">ISBN: <strong>${paper.isbn}</strong></p>` : ""}
              </div>
              <div class="pd-panel reveal-up" style="--delay:0.08s">
                <h2 class="section-heading">RESEARCH ABSTRACT &amp; RELEVANCE</h2>
                <p class="paper-detail-text">${paper.summary}</p>
                <p class="paper-detail-text">${paper.relevance}</p>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    return `
      <section class="section page-top-pad">
        <div class="container">
          <div class="page-breadcrumb">
            <a href="/" data-route="/">← Back to Home</a>
            <span>/ RESEARCH</span>
          </div>
          <div class="page-header-block reveal-up">
            <span class="micro-red">PUBLICATIONS &amp; FRAMEWORKS</span>
            <h1 class="page-title">RESEARCH PAPERS</h1>
          </div>
          <div class="research-page-grid">
            ${DATA.researchPapers
              .map(
                (rp, i) => `
              <div class="cert-group-card reveal-up" style="--delay:${i * 0.08}s">
                ${C.renderResearchCard(rp, false)}
                <p class="paper-extra">${rp.summary}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderNotFoundView() {
    return `
      <section class="section page-top-pad">
        <div class="container">
          <span class="micro-red">404</span>
          <h1 class="page-title">PAGE NOT FOUND</h1>
          <p class="page-lead">The route you requested does not exist.</p>
          <a href="/" data-route="/" class="btn-solid-red">RETURN HOME →</a>
        </div>
      </section>
    `;
  }

  function resolveRoute(path) {
    if (path === "/") return renderHomeView();
    if (path === "/projects") return renderProjectsIndexView();
    if (path.startsWith("/projects/")) return renderProjectDetailView(path.replace("/projects/", ""));
    if (path === "/skills") return renderSkillsView();
    if (path === "/education") return renderEducationView();
    if (path === "/achievements") return renderAchievementsView();
    if (path === "/certifications") return renderCertificationsView();
    if (path === "/research") return renderResearchView(null);
    if (path.startsWith("/research/")) return renderResearchView(path.replace("/research/", ""));
    if (path === "/contact") return C.renderContactFooter(DATA, true);
    return renderNotFoundView();
  }

  /* ------------------------------------------------------------------------
     5. Route Navigation + Cinematic PageTransition
     ------------------------------------------------------------------------ */
  function navigateTo(targetPath, { push = true, restoreScroll = false } = {}) {
    const nextPath = normalizePath(targetPath);
    if (currentPath === "/" && nextPath !== "/") {
      savedHomeScroll = window.scrollY;
    }

    if (push && nextPath !== currentPath) {
      window.history.pushState({ path: nextPath }, "", nextPath);
    }

    navList?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");

    const swap = () => {
      currentPath = nextPath;
      if (heroAnimationFrame) {
        cancelAnimationFrame(heroAnimationFrame);
        heroAnimationFrame = null;
      }

      appMain.innerHTML = resolveRoute(nextPath);
      updateActiveNav(nextPath);

      if (restoreScroll && nextPath === "/") {
        window.scrollTo({ top: savedHomeScroll, behavior: "auto" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }

      updateScroll();
      initViewBehaviors();

      requestAnimationFrame(() => {
        appMain.classList.remove("is-exiting");
        appMain.classList.add("is-entering");
        setTimeout(() => appMain.classList.remove("is-entering"), 380);
      });
    };

    if (prefersReducedMotion || !appMain.innerHTML.trim()) {
      swap();
      return;
    }

    appMain.classList.add("is-exiting");
    setTimeout(swap, 190);
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-route]");
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const route = link.getAttribute("data-route");
    const restoreScroll = link.getAttribute("data-restore-scroll") === "true";
    if (route) navigateTo(route, { push: true, restoreScroll });
  });

  window.addEventListener("popstate", () => {
    navigateTo(window.location.pathname, { push: false, restoreScroll: true });
  });

  /* ------------------------------------------------------------------------
     6. Per-View Animations & Interactive Controls
     ------------------------------------------------------------------------ */
  function initViewBehaviors() {
    // A. Reveal Observer (including handwriting triggers)
    const revealEls = appMain.querySelectorAll(".reveal-up, .handwriting-trigger, .reveal-fade");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const obs = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
      );
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          requestAnimationFrame(() => el.classList.add("is-visible"));
        } else {
          obs.observe(el);
        }
      });
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // B. Hero Portrait Parallax, Rim Lighting & Gentle Idle Motion
    //    (Uses Shreya's exact supplied black-suit portrait honestly without faking facial rigging)
    const portraitFrame = document.getElementById("portraitFrame");
    const portraitRimOverlay = document.getElementById("portraitRimOverlay");
    const hero = document.getElementById("hero");

    if (portraitFrame && hero && !prefersReducedMotion) {
      let targetX = 0;
      let targetY = 0;
      let curX = 0;
      let curY = 0;

      const onPointerMove = (clientX, clientY) => {
        const rect = hero.getBoundingClientRect();
        targetX = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2));
        targetY = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2));

        if (portraitRimOverlay) {
          const pRect = portraitFrame.getBoundingClientRect();
          const lx = ((clientX - pRect.left) / pRect.width) * 100;
          const ly = ((clientY - pRect.top) / pRect.height) * 100;
          portraitRimOverlay.style.setProperty("--lx", `${lx.toFixed(1)}%`);
          portraitRimOverlay.style.setProperty("--ly", `${ly.toFixed(1)}%`);
        }
      };

      hero.addEventListener("pointermove", (e) => onPointerMove(e.clientX, e.clientY), { passive: true });
      hero.addEventListener("pointerleave", () => {
        targetX = 0;
        targetY = 0;
      });

      const animatePortrait = (now) => {
        const t = now * 0.001;
        curX += (targetX - curX) * 0.08;
        curY += (targetY - curY) * 0.08;

        const idleY = Math.sin(t * 1.35) * 4;
        const shiftX = curX * 10;
        const shiftY = curY * 6 + idleY;
        const rotY = curX * 4.5;
        const rotX = -curY * 3.5;

        portraitFrame.style.transform =
          `perspective(1000px) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) ` +
          `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;

        heroAnimationFrame = requestAnimationFrame(animatePortrait);
      };

      heroAnimationFrame = requestAnimationFrame(animatePortrait);
    }

    // C. Project Detail Visual Tabs
    const pdTabs = appMain.querySelectorAll(".pd-tab");
    const pdCaption = document.getElementById("pdVisualCaption");
    pdTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        pdTabs.forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        if (pdCaption) pdCaption.textContent = tab.getAttribute("data-caption") || "";
      });
    });

    // D. Certifications Category Filter
    const certFilterBtns = appMain.querySelectorAll(".cert-filter-btn");
    const certCards = appMain.querySelectorAll("#certPageGrid .cert-group-card");
    certFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.getAttribute("data-group");
        certFilterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        certCards.forEach((card) => {
          const title = card.querySelector(".cert-group-title")?.textContent?.trim();
          card.style.display = group === "all" || title === group ? "" : "none";
        });
      });
    });

    // E. Contact Copy & Form
    const copyBtn = document.getElementById("copyEmailBtn");
    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      } catch {
        copyBtn.textContent = DATA.profile.email;
      }
    });

    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");
    contactForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName")?.value.trim() || "";
      const email = document.getElementById("cEmail")?.value.trim() || "";
      const msg = document.getElementById("cMsg")?.value.trim() || "";
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      window.location.href = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      if (formFeedback) {
        formFeedback.textContent = `Opening your email client with a draft to ${DATA.profile.email}.`;
      }
    });
  }

  // Initial render
  navigateTo(currentPath, { push: false });
})();
