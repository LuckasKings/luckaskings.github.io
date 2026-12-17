/* Interactive Cyberpunk Portfolio Controller (zero dependencies) */
(function () {
  const store = window.PORTFOLIO_DATA;
  const meta = store.meta;

  const savedLang = localStorage.getItem("luckaskings_lang");
  const browserPref = (navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en";
  let currentLang = savedLang === "en" || savedLang === "pt" ? savedLang : browserPref;
  let activeProject = null;
  let activeTab = "overview";
  let activeOutcome = "mortality";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyEmail() {
    const c = store[currentLang];
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(meta.email).then(() => showToast(c.contactSection.copiedToast));
    } else {
      showToast(meta.email);
    }
  }

  function animateBars() {
    document.querySelectorAll(".bar-fill[data-pct]").forEach((bar) => {
      requestAnimationFrame(() => {
        bar.style.width = bar.getAttribute("data-pct") + "%";
      });
    });
  }

  function renderPrintableCv(c) {
    const expHtml = c.experience
      .map(
        (role) => `
      <div class="cv-entry">
        <strong>${esc(role.company)}</strong> — ${esc(role.role)} <em>(${esc(role.period)})</em>
        <ul>${role.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </div>`
      )
      .join("");

    const projHtml = c.projects
      .map(
        (p) => `
      <div class="cv-entry">
        <strong>${esc(p.title)}</strong> (${esc(p.repoUrl)}) — ${esc(p.subtitle)}<br>
        <span>${esc(p.summary)}</span>
      </div>`
      )
      .join("");

    const eduHtml = c.education
      .map((ed) => `<li><strong>${esc(ed.degree)}</strong> — ${esc(ed.school)} (${esc(ed.period)})</li>`)
      .join("");

    const stackHtml = c.stackSection.groups
      .map((g) => `<div><strong>${esc(g.category)}:</strong> ${esc(g.items.join(", "))}</div>`)
      .join("");

    document.getElementById("printable-cv").innerHTML = `
      <h1>${esc(meta.name)}</h1>
      <div class="cv-role">${esc(c.hero.role)}</div>
      <div class="cv-meta">
        ${esc(meta.location)} · ${esc(meta.email)} · ${esc(meta.phoneDisplay)}<br>
        LinkedIn: ${esc(meta.linkedinUrl)} · GitHub: ${esc(meta.githubUrl)} · Portfolio: ${esc(meta.portfolioUrl)}
      </div>
      <h2>${esc(c.impactSection.title)}</h2>
      <p>${esc(c.hero.lead)}</p>
      <h2>${esc(c.projectsSection.title)}</h2>
      ${projHtml}
      <h2>${esc(c.experienceSection.title)}</h2>
      ${expHtml}
      <h2>${esc(c.stackSection.title)}</h2>
      ${stackHtml}
      <h2>Education / Formação</h2>
      <ul>${eduHtml}</ul>
    `;
  }

  function renderModalContent() {
    if (!activeProject) return;
    const c = store[currentLang];
    const p = activeProject;
    const ps = c.projectsSection;

    document.getElementById("modal-badge").textContent = p.badge;
    document.getElementById("modal-title").textContent = p.title;
    document.getElementById("modal-sub").textContent = p.subtitle;

    const tabs = [
      ["overview", ps.modalTabs.overview],
      ["architecture", ps.modalTabs.architecture],
      ["benchmarks", ps.modalTabs.benchmarks],
      ["figures", ps.modalTabs.figures]
    ];

    document.getElementById("modal-tabs").innerHTML = tabs
      .map(
        ([id, label]) =>
          `<button type="button" class="tab-btn ${activeTab === id ? "active" : ""}" data-tab="${id}">${esc(label)}</button>`
      )
      .join("");

    document.querySelectorAll("#modal-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-tab");
        renderModalContent();
      });
    });

    const bodyEl = document.getElementById("modal-body");

    if (activeTab === "overview") {
      const extraBtns = (p.extraLinks || [])
        .map(
          (l) =>
            `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${esc(l.label)}</a>`
        )
        .join("");

      bodyEl.innerHTML = `
        <div class="kpi-grid" style="margin-bottom:18px;">
          ${p.heroStats
            .map(
              (s) => `
            <div class="kpi-card accent-${esc(p.accent)}" style="padding:14px;">
              <div class="kpi-val" style="font-size:1.35rem;">${esc(s.k)}</div>
              <div class="kpi-sub">${esc(s.v)}</div>
            </div>`
            )
            .join("")}
        </div>
        <p style="margin:0 0 16px;color:var(--bright);">${esc(p.summary)}</p>
        <ul class="timeline-bullets" style="margin-bottom:18px;">
          ${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
        <div class="proj-tags">${p.stack.map((t) => `<span class="tag accent-${esc(p.accent)}">${esc(t)}</span>`).join("")}</div>
        <div class="proj-actions">
          <a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${esc(ps.liveBtn)}</a>
          <a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-magenta">${esc(ps.repoBtn)}</a>
          ${extraBtns}
        </div>
      `;
    } else if (activeTab === "architecture") {
      bodyEl.innerHTML = `
        <div class="flow-list">
          ${p.architectureFlow
            .map(
              (step, idx) =>
                `<div class="flow-step"><span style="color:var(--muted);margin-right:10px;">0${idx + 1} //</span>${esc(step)}</div>`
            )
            .join("")}
        </div>
      `;
    } else if (activeTab === "benchmarks") {
      if (p.benchmarks) {
        const rows = activeOutcome === "mortality" ? p.benchmarks.mortality : p.benchmarks.longStay;
        bodyEl.innerHTML = `
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <button type="button" class="tab-btn ${activeOutcome === "mortality" ? "active" : ""}" id="btn-out-mort">${esc(ps.outcomesLabels.mortality)}</button>
            <button type="button" class="tab-btn ${activeOutcome === "longStay" ? "active" : ""}" id="btn-out-stay">${esc(ps.outcomesLabels.longStay)}</button>
          </div>
          <p style="margin:0 0 8px;font-size:13px;color:var(--muted);">${esc(p.benchmarks.note)}</p>
          <div style="overflow-x:auto;">
            <table class="bench-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>ROC-AUC</th>
                  <th>PR-AUC</th>
                  <th>Brier</th>
                  <th>Sensitivity</th>
                  <th>Specificity</th>
                </tr>
              </thead>
              <tbody>
                ${rows
                  .map(
                    (r) => `
                  <tr class="${r.winner ? "winner" : ""}">
                    <td>${esc(r.model)}</td>
                    <td>${r.roc.toFixed(4)}</td>
                    <td>${r.pr.toFixed(4)}</td>
                    <td>${r.brier.toFixed(4)}</td>
                    <td>${esc(r.sens)}</td>
                    <td>${esc(r.spec)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
        document.getElementById("btn-out-mort").addEventListener("click", () => {
          activeOutcome = "mortality";
          renderModalContent();
        });
        document.getElementById("btn-out-stay").addEventListener("click", () => {
          activeOutcome = "longStay";
          renderModalContent();
        });
      } else if (p.findings) {
        bodyEl.innerHTML = `
          <div class="findings-grid">
            ${p.findings
              .map(
                (f) => `
              <div class="finding-card">
                <strong>${esc(f.metric)}</strong>
                <span style="font-size:13.5px;color:var(--body);">${esc(f.detail)}</span>
              </div>`
              )
              .join("")}
          </div>
        `;
      }
    } else if (activeTab === "figures") {
      bodyEl.innerHTML = `
        <div class="figures-grid">
          ${p.figures
            .map(
              (fig, idx) => `
            <div class="figure-card" data-fig-idx="${idx}">
              <img src="${esc(fig.url)}" alt="${esc(fig.title)}" loading="lazy">
              <div class="figure-title">${esc(fig.title)}</div>
              <p class="figure-caption">${esc(fig.caption)}</p>
            </div>`
            )
            .join("")}
        </div>
      `;
      bodyEl.querySelectorAll(".figure-card").forEach((card) => {
        card.addEventListener("click", () => {
          const fig = p.figures[Number(card.getAttribute("data-fig-idx"))];
          document.getElementById("lightbox-img").src = fig.url;
          document.getElementById("lightbox-img").alt = fig.title;
          document.getElementById("lightbox-caption").textContent = `${fig.title} — ${fig.caption}`;
          document.getElementById("lightbox").classList.add("open");
        });
      });
    }
  }

  function openProjectModal(projectId) {
    const c = store[currentLang];
    activeProject = c.projects.find((p) => p.id === projectId) || c.projects[0];
    activeTab = "overview";
    renderModalContent();
    document.getElementById("case-modal").classList.add("open");
  }

  function closeModals() {
    const lb = document.getElementById("lightbox");
    if (lb.classList.contains("open")) {
      lb.classList.remove("open");
      return;
    }
    document.getElementById("case-modal").classList.remove("open");
  }

  function renderPage() {
    const c = store[currentLang];
    document.documentElement.lang = currentLang === "pt" ? "pt-BR" : "en";
    document.getElementById("btn-lang-en").classList.toggle("active", currentLang === "en");
    document.getElementById("btn-lang-pt").classList.toggle("active", currentLang === "pt");

    // Nav
    const navItems = [
      ["#impact", c.nav.impact],
      ["#projects", c.nav.projects],
      ["#architecture", c.nav.architecture],
      ["#experience", c.nav.experience],
      ["#stack", c.nav.stack],
      ["#cv", c.nav.cv],
      ["#contact", c.nav.contact]
    ];
    document.getElementById("nav-links").innerHTML = navItems
      .map(([href, lbl]) => `<a href="${href}">${esc(lbl)}</a>`)
      .join("");

    // Hero
    document.getElementById("hero-sys-left").textContent = c.hero.sysLeft;
    document.getElementById("hero-sys-right").textContent = c.hero.sysRight;
    document.getElementById("hero-whoami").textContent = c.hero.whoami;
    document.getElementById("hero-role").textContent = c.hero.role;
    document.getElementById("hero-lead").textContent = c.hero.lead;
    document.getElementById("cta-primary").textContent = c.hero.ctaPrimary;
    const cvUrl = currentLang === "en"
      ? "./assets/Lucas_Reis_CV_English.pdf"
      : "./assets/LucasReis_CV_PT.pdf";
    document.getElementById("cta-cv").textContent = c.hero.ctaSecondary;
    document.getElementById("cta-cv").href = cvUrl;
    document.getElementById("btn-download-cv").href = cvUrl;
    document.getElementById("cta-cv").download = "";
    document.getElementById("btn-download-cv").download = "";
    document.getElementById("cta-contact").textContent = c.hero.ctaContact;
    document.getElementById("motto-label").textContent = c.hero.mottoLabel + " //";
    document.getElementById("motto-text").textContent = c.hero.mottoText;

    // Impact KPIs & Bars
    document.getElementById("impact-eyebrow").textContent = c.impactSection.eyebrow;
    document.getElementById("impact-title").textContent = c.impactSection.title;
    document.getElementById("impact-sub").textContent = c.impactSection.subtitle;
    document.getElementById("matrix-title").textContent = c.impactSection.matrixTitle;

    document.getElementById("kpi-grid").innerHTML = c.kpis
      .map(
        (k) => `
      <div class="kpi-card accent-${esc(k.accent)}">
        <div class="kpi-val">${esc(k.value)}</div>
        <div class="kpi-label">${esc(k.label)}</div>
        <div class="kpi-sub">${esc(k.sub)}</div>
      </div>`
      )
      .join("");

    document.getElementById("capability-bars").innerHTML = c.impactSection.bars
      .map(
        (b) => `
      <div class="bar-row accent-${esc(b.accent)}">
        <div class="bar-top">
          <span class="bar-name">${esc(b.name)}</span>
          <span class="bar-pct">${b.pct}%</span>
        </div>
        <div class="bar-track"><div class="bar-fill" data-pct="${b.pct}"></div></div>
        <div class="bar-detail">${esc(b.detail)}</div>
      </div>`
      )
      .join("");
    animateBars();

    // Case Studies
    document.getElementById("projects-eyebrow").textContent = c.projectsSection.eyebrow;
    document.getElementById("projects-title").textContent = c.projectsSection.title;
    document.getElementById("projects-sub").textContent = c.projectsSection.subtitle;

    document.getElementById("projects-grid").innerHTML = c.projects
      .map(
        (p) => `
      <article class="project-card accent-${esc(p.accent)}">
        <div class="proj-badge-row">
          <span class="proj-badge"><span class="proj-badge-dot"></span>${esc(p.badge)}</span>
        </div>
        <h3 class="proj-title">${esc(p.title)}</h3>
        <p class="proj-sub">${esc(p.subtitle)}</p>
        ${p.previewGif ? `
        <div class="proj-preview-wrap js-preview-gif" data-proj="${esc(p.id)}" role="button" tabindex="0" aria-label="${esc(p.title)} — ${esc(p.previewLabel || "")}">
          <img src="${esc(p.previewGif)}" alt="${esc(p.title)} dashboard preview" loading="lazy">
          <span class="proj-preview-pill"><span class="proj-badge-dot"></span>${esc(p.previewLabel || "")}</span>
          <span class="proj-preview-hint">${esc(c.projectsSection.expandHint || "")}</span>
        </div>` : ""}
        <div class="proj-metrics-grid">
          ${p.heroStats
            .map(
              (s) => `
            <div class="proj-stat">
              <div class="proj-stat-k">${esc(s.k)}</div>
              <div class="proj-stat-v">${esc(s.v)}</div>
            </div>`
            )
            .join("")}
        </div>
        <p class="proj-summary">${esc(p.summary)}</p>
        <div class="proj-tags">
          ${p.stack.slice(0, 6).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>
        <div class="proj-actions">
          <button type="button" class="btn btn-primary js-open-case" data-proj="${esc(p.id)}">${esc(c.projectsSection.inspectBtn)}</button>
          <a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${esc(c.projectsSection.liveBtn)}</a>
          <a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${esc(c.projectsSection.repoBtn)}</a>
        </div>
      </article>`
      )
      .join("");

    document.querySelectorAll(".js-open-case").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-proj")));
    });

    document.querySelectorAll(".js-preview-gif").forEach((box) => {
      const openPreview = () => {
        const p = c.projects.find((item) => item.id === box.getAttribute("data-proj"));
        if (!p || !p.previewGif) return;
        document.getElementById("lightbox-img").src = p.previewGif;
        document.getElementById("lightbox-img").alt = p.title;
        document.getElementById("lightbox-caption").textContent = `${p.title} — ${p.subtitle}`;
        document.getElementById("lightbox").classList.add("open");
      };
      box.addEventListener("click", openPreview);
      box.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openPreview();
        }
      });
    });

    // Architecture
    document.getElementById("arch-eyebrow").textContent = c.architectureSection.eyebrow;
    document.getElementById("arch-title").textContent = c.architectureSection.title;
    document.getElementById("arch-sub").textContent = c.architectureSection.subtitle;
    document.getElementById("wave-label").textContent = c.architectureSection.waveLabel;

    document.getElementById("pipeline-nodes").innerHTML = c.architectureSection.nodes
      .map(
        (n) => `
      <div class="pipe-node accent-${esc(n.accent)}">
        <div class="pipe-step">${esc(n.step)}</div>
        <div class="pipe-tools">${esc(n.tools)}</div>
        <p class="pipe-desc">${esc(n.desc)}</p>
      </div>`
      )
      .join("");

    // Experience & Education
    document.getElementById("exp-eyebrow").textContent = c.experienceSection.eyebrow;
    document.getElementById("exp-title").textContent = c.experienceSection.title;
    document.getElementById("exp-sub").textContent = c.experienceSection.subtitle;

    document.getElementById("timeline").innerHTML = c.experience
      .map(
        (role) => `
      <div class="timeline-item accent-${esc(role.accent)} ${role.current ? "current" : ""}">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-head">
          <span class="timeline-period">${esc(role.period)}</span>
          <span class="timeline-company">${esc(role.company)}</span>
          <span class="timeline-role">· ${esc(role.role)}</span>
        </div>
        <ul class="timeline-bullets">
          ${role.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("");

    document.getElementById("edu-grid").innerHTML = c.education
      .map(
        (ed) => `
      <div class="edu-card accent-${esc(ed.accent)}">
        <div class="edu-degree">${esc(ed.degree)}</div>
        <div class="edu-school">${esc(ed.school)}</div>
        <div class="edu-period">${esc(ed.period)}</div>
      </div>`
      )
      .join("");

    // Stack
    document.getElementById("stack-eyebrow").textContent = c.stackSection.eyebrow;
    document.getElementById("stack-title").textContent = c.stackSection.title;
    document.getElementById("stack-sub").textContent = c.stackSection.subtitle;

    document.getElementById("stack-grid").innerHTML = c.stackSection.groups
      .map(
        (g) => `
      <div class="stack-row accent-${esc(g.accent)}">
        <div class="stack-cat">${esc(g.category)}</div>
        <div class="stack-items">
          ${g.items.map((item) => `<span class="stack-pill">${esc(item)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");

    // CV & Contact
    document.getElementById("cv-eyebrow").textContent = c.cvSection.eyebrow;
    document.getElementById("cv-title").textContent = c.cvSection.title;
    document.getElementById("cv-sub").textContent = c.cvSection.subtitle;
    document.getElementById("cv-avail").textContent = c.cvSection.availability;
    document.getElementById("btn-download-cv").textContent = c.cvSection.printBtn;

    document.getElementById("contact-eyebrow").textContent = c.contactSection.eyebrow;
    document.getElementById("contact-title").textContent = c.contactSection.title;
    document.getElementById("contact-sub").textContent = c.contactSection.subtitle;
    document.getElementById("btn-copy-email").textContent = c.contactSection.copyEmail;

    document.getElementById("contact-grid").innerHTML = c.contactSection.cards
      .map(
        (card) => `
      <a href="${esc(card.url)}" target="${card.url.startsWith("mailto:") ? "_self" : "_blank"}" rel="noopener noreferrer" class="contact-card accent-${esc(card.accent)}">
        <span class="contact-lbl">${esc(card.label)}</span>
        <span class="contact-val">${esc(card.value)}</span>
      </a>`
      )
      .join("");

    document.getElementById("footer-text").textContent = c.footer;
    renderPrintableCv(c);

    if (activeProject) {
      activeProject = c.projects.find((p) => p.id === activeProject.id) || c.projects[0];
      renderModalContent();
    }
  }

  // Animated Neon Telemetry / ECG Canvas
  function startTelemetryCanvas() {
    const canvas = document.getElementById("telemetry-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let phase = 0;

    function ecgAt(u) {
      const m = u % 1;
      if (m > 0.14 && m < 0.18) return -0.18;
      if (m >= 0.18 && m < 0.22) return 0.25;
      if (m >= 0.22 && m < 0.26) return -0.85;
      if (m >= 0.26 && m < 0.30) return 0.45;
      if (m >= 0.30 && m < 0.34) return -0.1;
      return Math.sin(u * 6.283) * 0.04;
    }

    function draw() {
      const w = canvas.clientWidth || 800;
      const h = canvas.height;
      if (canvas.width !== w) canvas.width = w;

      ctx.clearRect(0, 0, w, h);

      // Subtle spectrum bars
      const barCount = Math.max(18, Math.floor(w / 28));
      const palette = ["rgba(0,217,255,0.16)", "rgba(63,185,80,0.16)", "rgba(255,43,214,0.16)", "rgba(240,180,41,0.16)"];
      for (let i = 0; i < barCount; i++) {
        const bx = 8 + i * (w / barCount);
        const bh = 12 + Math.abs(Math.sin(phase * 0.04 + i * 0.7)) * 28;
        ctx.fillStyle = palette[i % palette.length];
        ctx.fillRect(bx, h - bh - 6, 12, bh);
      }

      // Glowing ECG wave
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const u = x / 220 + phase * 0.008;
        const y = h * 0.52 + ecgAt(u) * 38;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#00d9ff";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#00d9ff";
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (!reduced) {
        phase += 1;
        requestAnimationFrame(draw);
      }
    }

    draw();
  }

  // Event wiring
  document.getElementById("btn-lang-en").addEventListener("click", () => {
    currentLang = "en";
    localStorage.setItem("luckaskings_lang", "en");
    renderPage();
  });

  document.getElementById("btn-lang-pt").addEventListener("click", () => {
    currentLang = "pt";
    localStorage.setItem("luckaskings_lang", "pt");
    renderPage();
  });

  document.getElementById("btn-copy-email").addEventListener("click", copyEmail);

  document.getElementById("modal-close").addEventListener("click", closeModals);
  document.getElementById("lightbox-close").addEventListener("click", closeModals);
  document.getElementById("case-modal").addEventListener("click", (ev) => {
    if (ev.target.id === "case-modal") closeModals();
  });
  document.getElementById("lightbox").addEventListener("click", (ev) => {
    if (ev.target.id === "lightbox") closeModals();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") closeModals();
  });

  renderPage();
  startTelemetryCanvas();
})();
