const {
  PROFILE,
  SKILLS,
  PROJECTS,
  LEETCODE_STATS,
  EDUCATION,
  ADMISSION_MERITS,
  MENTORSHIP
} = window.PORTFOLIO_DATA;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const NAV_ITEMS = [
  { id: "home", label: "Overview", href: "./index.html" },
  { id: "projects", label: "Projects & DSA", href: "./projects.html" },
  { id: "academics", label: "Academics & Merits", href: "./academics.html" },
  { id: "mentorship", label: "Mentorship", href: "./mentorship.html" },
  { id: "cv", label: "Interactive CV", href: "./cv.html" }
];

let toastTimer = null;
let currentProteusFilter = "all";
let currentMentorLevel = MENTORSHIP.levels[0].id;

function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label}: ${text}`);
  } catch {
    showToast(`${label}: ${text}`);
  }
}

function renderChrome(pageId) {
  const header = $("#siteHeader");
  if (header) {
    header.className = "topbar";
    const linksHtml = NAV_ITEMS.map(
      (n) =>
        `<a class="nav-link${n.id === pageId ? " active" : ""}" href="${n.href}">${n.label}</a>`
    ).join("");

    header.innerHTML = `
      <div class="container topbar-inner">
        <a href="./index.html" class="brand">
          <span class="monogram">${PROFILE.monogram}</span>
          <span>${PROFILE.name}</span>
        </a>
        <nav class="nav-links" aria-label="Primary">${linksHtml}</nav>
        <div class="nav-actions">
          <button id="cmdBtn" class="icon-btn" type="button" title="Quick Navigation (Ctrl+K)">
            <span>Search</span>
            <span class="kbd">⌘K</span>
          </button>
          <button id="themeBtn" class="icon-btn" type="button" aria-label="Toggle theme">
            <span>◐</span>
            <span id="themeLabel">Silver</span>
          </button>
          ${
            pageId === "cv"
              ? `<button id="topPrintBtn" class="pill-btn primary" type="button">Print PDF</button>`
              : `<a class="pill-btn primary" href="./cv.html">CV / PDF</a>`
          }
        </div>
      </div>
      <nav class="mobile-nav" aria-label="Mobile Navigation">${linksHtml}</nav>
    `;
  }

  const footer = $("#siteFooter");
  if (footer) {
    footer.innerHTML = `
      <div class="container footer-inner">
        <span>© 2026 ${PROFILE.name} · ${PROFILE.badge}</span>
        <div class="footer-links">
          <a href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="${PROFILE.links.leetcode}" target="_blank" rel="noopener noreferrer">LeetCode</a>
          <a href="${PROFILE.links.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="./cv.html">CV &amp; Contact</a>
        </div>
      </div>
    `;
  }
}

function setupTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("ahj-theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  const syncLabel = () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    const lbl = $("#themeLabel");
    if (lbl) lbl.textContent = isDark ? "Silver" : "Obsidian";
  };
  syncLabel();

  const toggleTheme = () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ahj-theme", next);
    syncLabel();
  };

  $("#themeBtn")?.addEventListener("click", toggleTheme);
  $("#topPrintBtn")?.addEventListener("click", () => window.print());
  return { toggleTheme };
}

function setupCommandPalette({ toggleTheme }) {
  const modal = $("#cmdModal");
  if (!modal) return;
  modal.innerHTML = `
    <div class="modal-panel">
      <input id="cmdInput" class="cmd-input" type="text" placeholder="Jump to page or action (projects, merits, mentorship, cv, theme)..." />
      <div id="cmdList" class="cmd-list"></div>
    </div>
  `;

  const input = $("#cmdInput");
  const list = $("#cmdList");

  const commands = [
    { name: "Overview (Home)", hint: "Page", run: () => (location.href = "./index.html") },
    { name: "Projects, LeetCode & Proteus Labs", hint: "Page", run: () => (location.href = "./projects.html") },
    { name: "Education & Admission Merits", hint: "Page", run: () => (location.href = "./academics.html") },
    { name: "Teaching & Academic Mentorship", hint: "Page", run: () => (location.href = "./mentorship.html") },
    { name: "Interactive CV & Direct Contact", hint: "Page", run: () => (location.href = "./cv.html") },
    { name: "Toggle Obsidian / Silver Theme", hint: "Theme", run: () => toggleTheme() },
    { name: "Print / Save Current View as PDF", hint: "Action", run: () => window.print() },
    { name: "Copy Email (ahjaber10020@gmail.com)", hint: "Contact", run: () => copyText(PROFILE.links.email, "Email") },
    { name: "Copy WhatsApp (01640611121)", hint: "Contact", run: () => copyText(PROFILE.links.whatsapp, "WhatsApp") },
    { name: "Open GitHub LeetCode Repository", hint: "External", run: () => window.open(PROFILE.links.githubLeetcodeRepo, "_blank", "noopener") },
    { name: "Open LeetCode Profile (@Jaber346)", hint: "External", run: () => window.open(PROFILE.links.leetcode, "_blank", "noopener") },
    { name: "Open LinkedIn Profile", hint: "External", run: () => window.open(PROFILE.links.linkedin, "_blank", "noopener") }
  ];

  const renderCmds = (q = "") => {
    const query = q.trim().toLowerCase();
    const matches = commands.filter(
      (c) => c.name.toLowerCase().includes(query) || c.hint.toLowerCase().includes(query)
    );
    list.innerHTML = matches.length
      ? ""
      : `<div style="padding:12px;font-size:0.8rem;color:var(--text-dim);">No matching commands.</div>`;

    matches.forEach((c, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item${idx === 0 ? " selected" : ""}`;
      btn.innerHTML = `<span>${c.name}</span><span class="hint">${c.hint}</span>`;
      btn.addEventListener("click", () => {
        closeModal();
        c.run();
      });
      list.appendChild(btn);
    });
  };

  const openModal = () => {
    modal.classList.add("open");
    input.value = "";
    renderCmds("");
    setTimeout(() => input.focus(), 10);
  };
  const closeModal = () => modal.classList.remove("open");

  $("#cmdBtn")?.addEventListener("click", openModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  input.addEventListener("input", () => renderCmds(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") list.querySelector(".cmd-item")?.click();
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      modal.classList.contains("open") ? closeModal() : openModal();
    } else if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* ---------- PAGE: HOME ---------- */
function renderHome() {
  $("#heroName").textContent = PROFILE.name;
  $("#heroHeadline").textContent = PROFILE.headline;
  $("#heroBio").textContent = PROFILE.bio;
  $("#heroBadge").textContent = PROFILE.badge;
  $("#heroLocation").textContent = PROFILE.location;

  const actionsEl = $("#heroActions");
  actionsEl.innerHTML = `
    <a class="action-chip highlight" href="./projects.html">Explore Projects &amp; DSA →</a>
    <a class="action-chip" href="./cv.html">Interactive CV</a>
    <a class="action-chip" href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    <a class="action-chip" href="${PROFILE.links.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
  `;

  const pillars = [
    {
      stat: "122 Solved",
      badge: "C / C++ · Arduino Uno",
      tone: "accent",
      title: "Code & Hardware Labs",
      desc: "CSE 109/110 C & C++ foundations, 122 LeetCode solutions on GitHub, an Arduino Uno OLED visualizer, and 5 Proteus simulations.",
      href: "./projects.html",
      linkText: "View Projects & Telemetry →"
    },
    {
      stat: "346th BUET",
      badge: "8 Top Universities",
      tone: "lime",
      title: "Academics & Merits",
      desc: "BUET EEE '25 (L1T1) alongside top merit ranks across MIST (58th), RUET (185th), BUTEX (226th), DU A (307th), and more.",
      href: "./academics.html",
      linkText: "Explore Academic Journey →"
    },
    {
      stat: "~1 Year",
      badge: "Secondary Track",
      tone: "violet",
      title: "STEM Mentorship",
      desc: "Concept-first tutoring in Higher Math, Physics, Chemistry & ICT for Class 6–12 and University Admission students.",
      href: "./mentorship.html",
      linkText: "Mentorship & Tuition →"
    }
  ];

  $("#homePillars").innerHTML = pillars
    .map(
      (p) => `
      <a class="card interactive pillar-card" href="${p.href}">
        <div>
          <span class="badge ${p.tone}">${p.badge}</span>
          <div class="pillar-stat" style="margin-top:12px;">${p.stat}</div>
          <h3 class="pillar-title">${p.title}</h3>
          <p class="pillar-desc">${p.desc}</p>
        </div>
        <span class="pillar-link">${p.linkText}</span>
      </a>
    `
    )
    .join("");

  $("#homeSkills").innerHTML = `
    <div class="card">
      <div class="project-top" style="margin-bottom:14px;">
        <h3 class="project-title">Active L1T1 Stack</h3>
        <span class="badge accent">Current</span>
      </div>
      <div class="skill-row">
        ${SKILLS.active
          .map(
            (s) => `
          <div class="skill-item">
            <div>
              <div class="skill-name">${s.name}</div>
              <div class="skill-desc">${s.context}</div>
            </div>
            <span class="badge">${s.level}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div class="project-top" style="margin-bottom:14px;">
          <h3 class="project-title">6–12 Month Learning Roadmap</h3>
          <span class="badge lime">Next Up</span>
        </div>
        <div class="skill-row">
          ${SKILLS.roadmap
            .map(
              (r) => `
            <div class="skill-item">
              <div>
                <div class="skill-name">${r.name}</div>
                <div class="skill-desc">${r.goal}</div>
              </div>
              <span class="badge olive">${r.horizon}</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
      <div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <span style="font-size:0.8rem;color:var(--text-muted);">Looking for my one-page resume or contact details?</span>
        <a class="text-link" href="./cv.html">Open Dossier &amp; Contact →</a>
      </div>
    </div>
  `;
}

/* ---------- PAGE: PROJECTS & DSA ---------- */
function renderProjectsPage() {
  const s = LEETCODE_STATS;
  const easyPct = ((s.easy.solved / s.solved) * 100).toFixed(1);
  const medPct = ((s.medium.solved / s.solved) * 100).toFixed(1);
  const hardPct = ((s.hard.solved / s.solved) * 100).toFixed(1);

  $("#telemetryGrid").innerHTML = `
    <div class="card">
      <div class="project-top">
        <div>
          <span class="badge accent">LeetCode · @${s.username}</span>
          <h3 class="project-title" style="margin-top:10px;">${s.solved} Problems Solved</h3>
        </div>
        <a class="text-link" href="${PROFILE.links.leetcode}" target="_blank" rel="noopener noreferrer">Open Profile ↗</a>
      </div>

      <div class="progress-track" aria-label="Difficulty breakdown">
        <div class="seg-easy" style="width:${easyPct}%"></div>
        <div class="seg-med" style="width:${medPct}%"></div>
        <div class="seg-hard" style="width:${hardPct}%"></div>
      </div>

      <div class="legend-row">
        <span><span class="dot" style="background:#22d3ee;"></span>Easy <strong class="mono">${s.easy.solved}</strong></span>
        <span><span class="dot" style="background:#a3e635;"></span>Medium <strong class="mono">${s.medium.solved}</strong></span>
        <span><span class="dot" style="background:#8b5cf6;"></span>Hard <strong class="mono">${s.hard.solved}</strong></span>
      </div>

      <div class="stack-list" style="margin-top:18px;">
        ${s.languages.map((l) => `<span class="stack-tag">${l.name}: ${l.count} solved</span>`).join("")}
        <span class="stack-tag">${s.badge}</span>
      </div>
    </div>

    <div class="card">
      <div class="project-top" style="margin-bottom:14px;">
        <span class="badge violet">Consistency Telemetry</span>
        <span class="badge">Past 12 Months</span>
      </div>
      <div class="stat-kv-grid">
        <div class="stat-kv">
          <div class="k">LeetCode Submissions</div>
          <div class="v">${s.submissionsYear}</div>
        </div>
        <div class="stat-kv">
          <div class="k">GitHub Contributions</div>
          <div class="v">${s.githubContributions}</div>
        </div>
        <div class="stat-kv">
          <div class="k">Active Days</div>
          <div class="v">${s.activeDays}</div>
        </div>
        <div class="stat-kv">
          <div class="k">All-Time Max Streak</div>
          <div class="v">${s.maxStreak} days</div>
        </div>
      </div>
    </div>
  `;

  const featuredList = PROJECTS.filter((p) => p.featured);
  if (featuredList.length) {
    $("#featuredRepoContainer").innerHTML = featuredList
      .map((item) => {
        const linksHtml = [];
        if (item.url) {
          linksHtml.push(
            `<a class="text-link" href="${item.url}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>`
          );
        }
        if (item.secondaryUrl) {
          linksHtml.push(
            `<a class="text-link" href="${item.secondaryUrl}" target="_blank" rel="noopener noreferrer">${item.secondaryLabel} ↗</a>`
          );
        }
        const footerRight = linksHtml.length
          ? `<div style="display:flex;gap:14px;flex-wrap:wrap;">${linksHtml.join("")}</div>`
          : `<span style="font-size:0.75rem;color:var(--text-dim);">Arduino Uno · 400 kHz I2C</span>`;

        return `
      <article class="card interactive project-card" style="border-color:rgba(139,92,246,0.34);">
        <div>
          <div class="project-top">
            <div>
              <span class="badge violet" style="margin-bottom:10px;">${item.tag}</span>
              <h3 class="project-title">${item.title}</h3>
            </div>
            <span class="badge accent">${item.status}</span>
          </div>
          <p class="project-summary" style="margin-top:10px;">${item.summary}</p>
          <ul class="project-bullets" style="margin-top:10px;">
            ${item.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </div>
        <div class="project-footer">
          <div class="stack-list">
            ${item.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
          </div>
          ${footerRight}
        </div>
      </article>
    `;
      })
      .join("");
  }

  const hardware = PROJECTS.filter((p) => p.category === "hardware");
  const drawProteus = () => {
    const items =
      currentProteusFilter === "all"
        ? hardware
        : hardware.filter((p) => p.subcat === currentProteusFilter);

    $("#proteusGrid").innerHTML = items
      .map(
        (p) => `
      <article class="card interactive project-card">
        <div>
          <div class="project-top">
            <div>
              <span class="badge olive" style="margin-bottom:8px;">${p.tag}</span>
              <h3 class="project-title">${p.title}</h3>
            </div>
            <span class="badge">${p.status}</span>
          </div>
          <p class="project-summary" style="margin-top:10px;">${p.summary}</p>
          <ul class="project-bullets" style="margin-top:10px;">
            ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </div>
        <div class="project-footer">
          <div class="stack-list">
            ${p.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
          </div>
          <span style="font-size:0.75rem;color:var(--text-dim);">Proteus VSM Simulation</span>
        </div>
      </article>
    `
      )
      .join("");
  };

  drawProteus();
  $$("#projectFilters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentProteusFilter = btn.dataset.filter;
      $$("#projectFilters .filter-btn").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      drawProteus();
    });
  });
}

/* ---------- PAGE: ACADEMICS ---------- */
function renderAcademicsPage() {
  $("#educationList").innerHTML = EDUCATION.map(
    (e) => `
      <div class="card timeline-item">
        <div class="timeline-period">${e.period}</div>
        <div class="timeline-body">
          <h3>${e.institution}</h3>
          <div class="deg">${e.degree}</div>
          <p>${e.detail}</p>
        </div>
      </div>
    `
  ).join("");

  $("#meritsGrid").innerHTML = ADMISSION_MERITS.map(
    (m) => `
      <div class="card interactive merit-card${m.university === "BUET" ? " buet" : ""}">
        <span class="merit-uni">${m.university}</span>
        <span class="merit-rank">${m.rank}</span>
        <span class="merit-meta">${m.unit} · ${m.note}</span>
      </div>
    `
  ).join("");
}

/* ---------- PAGE: MENTORSHIP ---------- */
function renderMentorshipPage() {
  const active =
    MENTORSHIP.levels.find((l) => l.id === currentMentorLevel) || MENTORSHIP.levels[0];

  $("#mentorshipLayout").innerHTML = `
    <div class="card">
      <div class="project-top" style="margin-bottom:14px;">
        <h3 class="project-title">Select Academic Level</h3>
        <span class="badge lime">${MENTORSHIP.experience}</span>
      </div>
      <div class="level-list" id="mentorLevelList">
        ${MENTORSHIP.levels
          .map(
            (l) => `
          <button type="button" class="level-tab-btn${l.id === active.id ? " active" : ""}" data-level="${l.id}">
            <span>${l.label}</span>
            <span class="mono" style="font-size:0.72rem;">${l.subjects.length} ${l.subjects.length === 1 ? "subject" : "subjects"}</span>
          </button>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="card">
      <span class="badge accent">${active.label}</span>
      <h3 class="project-title" style="margin-top:12px;">Subjects Covered</h3>
      <div class="subject-pills">
        ${active.subjects.map((sub) => `<span class="badge violet">${sub}</span>`).join("")}
      </div>
      <p class="project-summary">${active.focus}</p>
      <div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <span style="font-size:0.8rem;color:var(--text-muted);">${MENTORSHIP.location}</span>
        <a class="text-link" href="https://wa.me/${PROFILE.links.whatsappIntl}" target="_blank" rel="noopener noreferrer">Message on WhatsApp ↗</a>
      </div>
    </div>
  `;

  $$("#mentorLevelList .level-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMentorLevel = btn.dataset.level;
      renderMentorshipPage();
    });
  });

  $("#mentorPillars").innerHTML = MENTORSHIP.pillars
    .map(
      (pillar, i) => `
      <div class="card">
        <span class="badge olive">0${i + 1}</span>
        <p class="project-summary" style="margin-top:12px;color:var(--text);">${pillar}</p>
      </div>
    `
    )
    .join("");
}

/* ---------- PAGE: INTERACTIVE CV & CONTACT ---------- */
function renderCvPage() {
  $("#cvSheet").innerHTML = `
    <div class="cv-head">
      <div class="cv-head-left">
        <img class="cv-avatar" src="./assets/avatar-pro.jpg" alt="${PROFILE.name}" />
        <div>
          <h2 style="margin:0;font-size:1.35rem;letter-spacing:-0.02em;">${PROFILE.name}</h2>
          <div style="font-size:0.88rem;color:var(--text-muted);margin-top:2px;">${PROFILE.headline}</div>
          <div class="stack-list" style="margin-top:8px;">
            <span class="badge accent">${PROFILE.badge}</span>
            <span class="badge">${PROFILE.location}</span>
            <span class="badge">WhatsApp: ${PROFILE.links.whatsapp}</span>
            <span class="badge">${PROFILE.links.email}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="cv-columns">
      <div>
        <div class="cv-block">
          <h3 class="cv-label">Summary</h3>
          <p class="project-summary">${PROFILE.bio}</p>
        </div>

        <div class="cv-block">
          <h3 class="cv-label">Education</h3>
          ${EDUCATION.map(
            (e) => `
            <div style="margin-bottom:13px;">
              <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <strong style="font-size:0.88rem;">${e.institution}</strong>
                <span class="mono" style="font-size:0.73rem;color:var(--cyan-text);">${e.period}</span>
              </div>
              <div style="font-size:0.82rem;color:var(--text);">${e.degree}</div>
              <div style="font-size:0.79rem;color:var(--text-muted);margin-top:2px;">${e.detail}</div>
            </div>
          `
          ).join("")}
        </div>

        <div class="cv-block">
          <h3 class="cv-label">Projects &amp; Lab Simulations</h3>
          <div style="margin-bottom:12px;">
            <strong style="font-size:0.88rem;">LeetCode Submissions Archive (github.com/AH-Jaber/LeetCode)</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">
              122 problems solved (94 Easy, 25 Medium, 3 Hard) · 222 yearly submissions · 50 Days Badge 2026 · Primary languages: C (118), C++ (5).
            </div>
          </div>
          <div style="margin-bottom:12px;">
            <strong style="font-size:0.88rem;">Arduino Uno OLED Lyric &amp; FX Visualizer (Hardware Build)</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">
              128×64 I2C SSD1306 OLED (400 kHz) running 33 PROGMEM-stored scenes, 16×16 bat/moon sprites, 7 visual FX modes, and a 16-bar equalizer (audio synced via CapCut).
            </div>
          </div>
          <div>
            <strong style="font-size:0.88rem;">Proteus ISIS &amp; Arduino Beginner Labs (5 Simulations)</strong>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">
              PIR Motion Detector, 16×2 Character LCD Interfacing, Analog Signal Acquisition, Digital Signal Input Capture, and LED Blink Timing Control.
            </div>
          </div>
        </div>

        <div class="cv-block">
          <h3 class="cv-label">Teaching &amp; Academic Mentorship</h3>
          <strong style="font-size:0.88rem;">Private STEM Mentor (${MENTORSHIP.experience})</strong>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-top:3px;">
            ${MENTORSHIP.location} · Higher Mathematics, Physics, Chemistry &amp; ICT across Class 6–12 and University Admission preparation.
          </div>
        </div>
      </div>

      <div>
        <div class="cv-block">
          <h3 class="cv-label">Technical Skills</h3>
          ${SKILLS.active
            .map(
              (s) => `
            <div style="margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
                <strong>${s.name}</strong>
                <span class="mono" style="font-size:0.72rem;color:var(--text-dim);">${s.level}</span>
              </div>
              <div style="font-size:0.77rem;color:var(--text-muted);">${s.context}</div>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="cv-block">
          <h3 class="cv-label">Learning Roadmap (6–12 Mo)</h3>
          ${SKILLS.roadmap
            .map(
              (r) => `
            <div style="margin-bottom:8px;">
              <strong style="font-size:0.84rem;">${r.name}</strong>
              <div style="font-size:0.77rem;color:var(--text-muted);">${r.goal}</div>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="cv-block">
          <h3 class="cv-label">Admission Merit Positions</h3>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;">
            ${ADMISSION_MERITS.map(
              (m) => `
              <div style="padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:0.77rem;">
                <span class="mono" style="color:var(--text-dim);">${m.university}</span><br/>
                <strong class="mono">${m.rank}</strong>
              </div>
            `
            ).join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  const items = [
    {
      label: "Email (Click to Copy)",
      value: PROFILE.links.email,
      action: () => copyText(PROFILE.links.email, "Email")
    },
    {
      label: "WhatsApp / Call",
      value: PROFILE.links.whatsapp,
      href: `https://wa.me/${PROFILE.links.whatsappIntl}`
    },
    {
      label: "LinkedIn",
      value: "ah-jaber-489379427",
      href: PROFILE.links.linkedin
    },
    {
      label: "GitHub",
      value: "github.com/AH-Jaber",
      href: PROFILE.links.github
    },
    {
      label: "LeetCode",
      value: "leetcode.com/u/Jaber346",
      href: PROFILE.links.leetcode
    },
    {
      label: "Facebook",
      value: "fb.com/jaber01212",
      href: PROFILE.links.facebook
    }
  ];

  const grid = $("#contactGrid");
  grid.innerHTML = "";
  items.forEach((item) => {
    if (item.href) {
      const a = document.createElement("a");
      a.className = "contact-box";
      a.href = item.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<span class="label">${item.label}</span><span class="mono">${item.value} ↗</span>`;
      grid.appendChild(a);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "contact-box";
      btn.style.textAlign = "left";
      btn.innerHTML = `<span class="label">${item.label}</span><span class="mono">${item.value}</span>`;
      btn.addEventListener("click", item.action);
      grid.appendChild(btn);
    }
  });

  $("#cvPrintBtn")?.addEventListener("click", () => window.print());
  $("#cvCopyEmailBtn")?.addEventListener("click", () => copyText(PROFILE.links.email, "Email"));
}

function init() {
  const pageId = document.body.dataset.page || "home";
  renderChrome(pageId);
  const themeApi = setupTheme();
  setupCommandPalette(themeApi);

  if (pageId === "home") renderHome();
  else if (pageId === "projects") renderProjectsPage();
  else if (pageId === "academics") renderAcademicsPage();
  else if (pageId === "mentorship") renderMentorshipPage();
  else if (pageId === "cv") renderCvPage();
}

init();
