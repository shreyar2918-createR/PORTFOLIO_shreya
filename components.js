(() => {
  "use strict";

  const ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="5"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M5 6H3v2a3 3 0 0 0 3 3M19 6h2v2a3 3 0 0 1-3 3"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></svg>',
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>'
  };

  function renderProjectVisual(project, large = false) {
    const cls = large ? "project-visual-large" : "project-media-frame";
    return `
      <div class="${cls}">
        <img
          src="${project.image}"
          alt="${project.imageAlt || project.title}"
          class="project-actual-img"
          loading="${large ? "eager" : "lazy"}"
        />
      </div>`;
  }

  function renderProjectCard(project, idx) {
    const delay = (idx % 6) * 0.06;
    const techTags = (project.technologies || []).slice(0, 5);
    return `
      <article class="project-row-card reveal-up" style="--delay:${delay}s">
        <a href="/projects/${project.slug}" class="project-row-link" data-route="/projects/${project.slug}">
          ${renderProjectVisual(project, false)}
          <div class="project-row-body">
            <div class="project-row-head">
              <span class="project-num">${project.number}</span>
              <div class="project-info">
                <h3>${project.title}</h3>
                <p class="project-sub">${project.subtitle}</p>
              </div>
            </div>
            <p class="project-blurb">${project.shortDesc}</p>
            <div class="skill-tags project-row-tags">
              ${techTags.map((t) => `<span>${t}</span>`).join("")}
            </div>
          </div>
          <div class="project-cta-col">
            <span class="view-proj-label">View Project</span>
            <span class="project-arrow" aria-hidden="true">→</span>
          </div>
        </a>
      </article>`;
  }

  function renderSkillCategory(cat, showAllTags = true) {
    const tags = showAllTags ? cat.items : cat.items.slice(0, 6);
    return `
      <div class="skill-row">
        <span class="skill-cat-label">${cat.title}</span>
        <div class="skill-tags">
          ${tags.map((item) => `<span>${item}</span>`).join("")}
        </div>
      </div>`;
  }

  function renderEducationTimeline(items) {
    return `
      <div class="edu-timeline">
        ${items
          .map(
            (ed) => `
          <div class="edu-item">
            <span class="edu-dot" aria-hidden="true"></span>
            <div class="edu-content">
              <h4>${ed.degree}</h4>
              <p class="edu-school">${ed.institution} · ${ed.period}</p>
              <span class="edu-score">${ed.score}</span>
            </div>
          </div>`
          )
          .join("")}
      </div>`;
  }

  function renderAchievementCard(item) {
    return `
      <div class="achievement-item">
        <span class="circle-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.award}</span>
        <div class="achievement-body">
          <h4>${item.title}</h4>
          <p class="ach-org">${item.org} · ${item.date}</p>
          <p class="ach-detail">${item.detail}</p>
        </div>
      </div>`;
  }

  function renderResearchCard(paper, compact = false) {
    return `
      <article class="research-item">
        <span class="circle-icon" aria-hidden="true">${ICONS.book}</span>
        <div class="research-body">
          <span class="micro-red">${paper.number}</span>
          <h4><a href="/research/${paper.slug}" data-route="/research/${paper.slug}">${paper.title}</a></h4>
          <p>${paper.venue}</p>
          ${!compact ? `<p>${paper.publication}${paper.publisher ? ` · Publisher: ${paper.publisher}` : ""}</p>` : ""}
          ${paper.isbn ? `<p class="isbn-line">ISBN: <strong>${paper.isbn}</strong></p>` : ""}
          <a href="/research/${paper.slug}" data-route="/research/${paper.slug}" class="inline-route-link">Read Paper Details →</a>
        </div>
      </article>`;
  }

  function renderCertificationCard(group, compact = false) {
    if (compact) {
      const summary = group.items.map((i) => `${i.name}${i.grade && i.grade !== "Earned" && i.grade !== "Completed" ? ` (${i.grade})` : ""}`).join(" · ");
      return `
        <li class="cert-compact-row">
          <span class="cert-check" aria-hidden="true">${ICONS.check}</span>
          <div>
            <strong>${group.group}</strong> — <span>${summary}</span>
          </div>
        </li>`;
    }
    return `
      <div class="cert-group-card reveal-up">
        <h3 class="cert-group-title">${group.group}</h3>
        <div class="cert-items">
          ${group.items
            .map(
              (item) => `
            <div class="cert-entry">
              <div>
                <h4>${item.name}</h4>
                <p>${item.org} · ${item.date}</p>
              </div>
              <span class="cert-grade">${item.grade}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  }

  function renderLaptopMockup() {
    return `
      <div class="laptop-stage" aria-label="Portfolio preview laptop mockup">
        <div class="desk-mug" aria-hidden="true">S</div>
        <div class="laptop-bezel">
          <div class="laptop-screen">
            <div class="screen-nav">
              <span>SHREYA R.</span>
              <span class="screen-dot"></span>
            </div>
            <div class="screen-hero">
              <div class="screen-copy">
                <span class="screen-kicker">AI &amp; ML ENGINEER</span>
                <strong>SHREYA R.<br />PORTFOLIO</strong>
              </div>
              <div class="screen-slash" aria-hidden="true"></div>
            </div>
            <div class="screen-bars"><span></span><span></span><span></span></div>
          </div>
        </div>
        <div class="laptop-base" aria-hidden="true"></div>
      </div>`;
  }

  function renderContactFooter(data, standalone = false) {
    const p = data.profile;
    return `
      <section class="section contact-section ${standalone ? "page-top-pad" : ""}" id="contact">
        <div class="container">
          ${standalone ? `<div class="page-breadcrumb"><a href="/" data-route="/">← Back to Home</a><span>/ CONTACT</span></div>` : ""}
          <div class="contact-grid">
            <div class="contact-left reveal-up">
              <h2 class="contact-heading">LET'S WORK<br />TOGETHER <span class="sparkle" aria-hidden="true">✦</span></h2>
              <p class="contact-desc">
                I'm open to collaborations, project opportunities and innovative ideas. Let's create impactful solutions together.
              </p>
              <div class="contact-cta-row">
                <a href="mailto:${p.email}" class="btn-outline-red">Let's Connect ↗</a>
                <span class="avail-pill"><i class="red-dot" aria-hidden="true"></i>${p.availability}</span>
              </div>
            </div>

            <div class="contact-middle reveal-up" style="--delay:0.08s">
              <div class="contact-item">
                <span class="circle-icon" aria-hidden="true">${ICONS.mail}</span>
                <div class="contact-value-row">
                  <a href="mailto:${p.email}">${p.email}</a>
                  <button type="button" class="mini-copy" id="copyEmailBtn">Copy</button>
                </div>
              </div>
              <div class="contact-item">
                <span class="circle-icon" aria-hidden="true">${ICONS.phone}</span>
                <a href="tel:${p.phone}">${p.phone}</a>
              </div>
              <div class="contact-item">
                <span class="circle-icon" aria-hidden="true">${ICONS.linkedin}</span>
                <a href="${p.linkedin}" target="_blank" rel="noopener noreferrer">linkedin.com/in/shreya-r-4115b93b7</a>
              </div>
              <div class="contact-item">
                <span class="circle-icon" aria-hidden="true">${ICONS.github}</span>
                <a href="${p.github}" target="_blank" rel="noopener noreferrer">github.com/shreyar2918-createR</a>
              </div>
            </div>

            <div class="contact-right reveal-up" style="--delay:0.16s">
              ${renderLaptopMockup()}
            </div>
          </div>

          ${
            standalone
              ? `
            <div class="contact-form-panel reveal-up">
              <h3 class="panel-heading">SEND A DIRECT MESSAGE</h3>
              <form class="contact-form" id="contactForm">
                <div class="form-row-2">
                  <label><span>Your Name</span><input type="text" id="cName" required placeholder="Your name" /></label>
                  <label><span>Your Email</span><input type="email" id="cEmail" required placeholder="you@example.com" /></label>
                </div>
                <label><span>Message</span><textarea id="cMsg" rows="4" required placeholder="Collaboration, internship, or project inquiry..."></textarea></label>
                <button type="submit" class="btn-solid-red">OPEN EMAIL DRAFT →</button>
                <p class="form-feedback" id="formFeedback" role="status" aria-live="polite"></p>
              </form>
            </div>`
              : ""
          }
        </div>
      </section>`;
  }

  window.PORTFOLIO_COMPONENTS = {
    ICONS,
    renderProjectVisual,
    renderProjectCard,
    renderSkillCategory,
    renderEducationTimeline,
    renderAchievementCard,
    renderResearchCard,
    renderCertificationCard,
    renderContactFooter
  };
})();
