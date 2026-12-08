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
  { id: "home", label: "Home", href: "./index.html" },
  { id: "projects", label: "Projects", href: "./projects.html" },
  { id: "academics", label: "Academics", href: "./academics.html" },
  { id: "mentorship", label: "Mentorship", href: "./mentorship.html" },
  { id: "cv", label: "CV", href: "./cv.html" }
];

let toastTimer = null;
let currentProteusFilter = "all";
let currentMentorLevel = MENTORSHIP.levels[0].id;
let oledInterval = null;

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
    header.className = "mast";
    const linksHtml = NAV_ITEMS.filter((n) => n.id !== "home")
      .map(
        (n) =>
          `<a class="nav-link${n.id === pageId ? " active" : ""}" href="${n.href}">${n.label}</a>`
      )
      .join("");

    const mobileHtml = NAV_ITEMS.map(
      (n) =>
        `<a class="nav-link${n.id === pageId ? " active" : ""}" href="${n.href}">${n.label}</a>`
    ).join("");

    header.innerHTML = `
      <div class="wrap mast-inner">
        <a href="./index.html" class="brand">
          <span class="monogram">ahj<span class="dot-acc">.</span></span>
          <span class="brand-name">${PROFILE.shortName}</span>
        </a>

        <div class="mast-right">
          <nav class="nav-links" aria-label="Primary">${linksHtml}</nav>
          <button id="cmdBtn" class="icon-btn" type="button" title="Quick Search (Ctrl+K)" aria-label="Open command palette">
            <span>⌘K</span>
          </button>
          <button id="themeBtn" class="icon-btn" type="button" aria-label="Toggle dark or light theme">
            <span>◐</span>
            <span id="themeLabel">Light</span>
          </button>
          <a class="cta-pill" href="#contact">Contact</a>
        </div>
      </div>
      <nav class="wrap mobile-nav" aria-label="Mobile Navigation">${mobileHtml}</nav>
    `;
  }

  const footer = $("#siteFooter");
  if (footer) {
    footer.id = "contact";
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="wrap">
        <div class="footer-eyebrow">Contact</div>
        <h2 class="footer-title">Get in touch<span>.</span></h2>
        <p class="footer-note">
          Commuting daily between Savar and BUET campus. Open to EEE hardware collaborations, coding projects, and STEM academic tutoring.
        </p>

        <div class="footer-grid">
          <button type="button" class="footer-item" id="footerEmailBtn">
            <span>Email</span>
            <span class="sub">${PROFILE.links.email} · Copy</span>
          </button>
          <a class="footer-item" href="https://wa.me/${PROFILE.links.whatsappIntl}" target="_blank" rel="noopener noreferrer">
            <span>WhatsApp / Call</span>
            <span class="sub">${PROFILE.links.whatsapp} ↗</span>
          </a>
          <a class="footer-item" href="${PROFILE.links.github}" target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            <span class="sub">github.com/AH-Jaber ↗</span>
          </a>
          <a class="footer-item" href="${PROFILE.links.linkedin}" target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span>
            <span class="sub">ah-jaber-489379427 ↗</span>
          </a>
          <a class="footer-item" href="${PROFILE.links.leetcode}" target="_blank" rel="noopener noreferrer">
            <span>LeetCode</span>
            <span class="sub">@Jaber346 · 122 Solved ↗</span>
          </a>
          <a class="footer-item" href="./cv.html">
            <span>View Interactive CV</span>
            <span class="sub">Printable A4 Dossier →</span>
          </a>
        </div>

        <div class="signature-bar">
          <span>${PROFILE.name}</span>
          <span>${PROFILE.badge} · Savar, Dhaka</span>
        </div>
      </div>
    `;

    $("#footerEmailBtn")?.addEventListener("click", () =>
      copyText(PROFILE.links.email, "Email")
    );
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
  return { toggleTheme };
}

function setupCommandPalette({ toggleTheme }) {
  const modal = $("#cmdModal");
  if (!modal) return;
  modal.innerHTML = `
    <div class="modal-panel">
      <input id="cmdInput" class="cmd-input" type="text" placeholder="Jump to page or action (projects, academics, mentorship, cv, theme)..." />
      <div id="cmdList" class="cmd-list"></div>
    </div>
  `;

  const input = $("#cmdInput");
  const list = $("#cmdList");

  const commands = [
    { name: "Overview (Home)", hint: "Page", run: () => (location.href = "./index.html") },
    { name: "Projects, LeetCode & Arduino OLED", hint: "Page", run: () => (location.href = "./projects.html") },
    { name: "Education & Admission Merits", hint: "Page", run: () => (location.href = "./academics.html") },
    { name: "Teaching & Academic Mentorship", hint: "Page", run: () => (location.href = "./mentorship.html") },
    { name: "Interactive CV & Printable PDF", hint: "Page", run: () => (location.href = "./cv.html") },
    { name: "Toggle Obsidian / Silver Theme", hint: "Theme", run: () => toggleTheme() },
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
      : `<div style="padding:12px;font-size:0.82rem;color:var(--text-dim);">No matching commands.</div>`;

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

/* ---------- INTERACTIVE HERO OLED WIDGET ---------- */
function setupOledWidget() {
  const screen = $("#oledScreen");
  const lyricEl = $("#oledLyric");
  const spriteEl = $("#oledSpriteRow");
  const eqEl = $("#oledEq");
  if (!screen || !eqEl) return;

  eqEl.innerHTML = Array.from({ length: 16 })
    .map(() => `<span class="oled-bar" style="height:6px;"></span>`)
    .join("");
  const bars = $$(".oled-bar", eqEl);

  const batSvg = `<svg width="15" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true"><path d="M1 3c2 0 3 2 5 3l2-2 2 2c2-1 3-3 5-3-1 3-2 5-4 6l-1 2-2-1-2 1-1-2C3 8 2 6 1 3z"/></svg>`;
  const moonSvg = `<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M10.5 1.5a6.5 6.5 0 1 0 4 11.6A5.5 5.5 0 0 1 10.5 1.5z"/></svg>`;

  const modes = {
    type: {
      text: "The morning light is turning blue",
      sprites: "",
      invert: false,
      shake: false
    },
    bats: {
      text: "DRACULA",
      sprites: `<span>${batSvg}</span><span>${batSvg}</span>`,
      invert: false,
      shake: false
    },
    moon: {
      text: "In the darkness, I would never leave",
      sprites: `<span style="font-size:0.65rem;opacity:0.8;">✦  ·  ✦</span><span>${moonSvg}</span>`,
      invert: false,
      shake: false
    },
    glitch: {
      text: "the feeling is BIZARRE",
      sprites: `<span style="font-size:0.62rem;opacity:0.7;">— — —</span><span style="font-size:0.62rem;opacity:0.7;">— —</span>`,
      invert: false,
      shake: true
    },
    invert: {
      text: "Run from the sun like Dracula",
      sprites: `<span>${batSvg}</span><span>${moonSvg}</span>`,
      invert: true,
      shake: false
    }
  };

  let activeMode = "type";
  let tick = 0;

  const applyMode = (fx) => {
    activeMode = fx;
    const cfg = modes[fx] || modes.type;
    screen.classList.toggle("inverted", cfg.invert);
    lyricEl.classList.toggle("shake", cfg.shake);
    spriteEl.innerHTML = cfg.sprites;
    if (fx === "type") {
      tick = 0;
    } else {
      lyricEl.textContent = cfg.text;
    }
  };

  $$("#oledControls .fx-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#oledControls .fx-btn").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      applyMode(btn.dataset.fx);
    });
  });

  clearInterval(oledInterval);
  oledInterval = setInterval(() => {
    tick++;
    bars.forEach((bar, i) => {
      const h = 3 + Math.round(6.5 * (Math.sin(tick * 0.45 + i * 0.7) + 1));
      bar.style.height = `${h}px`;
    });

    if (activeMode === "type") {
      const full = modes.type.text;
      const chars = (tick % (full.length + 14)) + 1;
      lyricEl.textContent = full.slice(0, Math.min(full.length, chars));
    } else if (activeMode === "glitch") {
      lyricEl.style.transform =
        tick % 3 === 0 ? `translate(${(tick % 5) - 2}px, 0)` : "translate(0,0)";
    } else {
      lyricEl.style.transform = "";
    }
  }, 130);
}

/* ---------- PAGE: HOME ---------- */
function renderHome() {
  $("#heroBadge").textContent = PROFILE.badge;
  $("#heroLead").textContent =
    "I study Electrical & Electronic Engineering at BUET (L1T1) and commute from Savar. I solve DSA problems in C/C++, tinker with Arduino Uno OLED displays & Proteus circuits, and tutor STEM students.";

  setupOledWidget();

  $("#homeWorkGrid").innerHTML = `
    <article class="work-card">
      <div class="work-frame">
        <div class="project-top">
          <span class="badge accent">Arduino Uno · I2C OLED</span>
          <span class="badge">Hardware Build</span>
        </div>
        <div>
          <div style="font-size:1.45rem;font-weight:700;letter-spacing:-0.03em;">33 PROGMEM Scenes</div>
          <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">128×64 SSD1306 @ 400 kHz · 7 FX modes · 16-bar equalizer</div>
        </div>
        <div class="stack-list">
          <span class="stack-tag">Arduino Uno</span>
          <span class="stack-tag">C++</span>
          <span class="stack-tag">Adafruit_GFX</span>
          <span class="stack-tag">PROGMEM</span>
        </div>
      </div>
      <div class="work-kicker">Embedded · Hardware</div>
      <h3 class="work-title">Arduino Uno OLED Lyric &amp; FX Visualizer</h3>
      <p class="work-desc">
        Millisecond-synced lyric and sprite engine fitting inside the Uno's 2 KB SRAM via Flash storage, paired with CapCut audio sync.
      </p>
      <div class="work-links">
        <a class="inline-link" href="./projects.html">Inspect build &amp; Proteus labs →</a>
      </div>
    </article>

    <article class="work-card">
      <div class="work-frame">
        <div class="project-top">
          <span class="badge violet">C / C++ · DSA</span>
          <span class="badge lime">50 Days Badge 2026</span>
        </div>
        <div>
          <div style="font-size:1.45rem;font-weight:700;letter-spacing:-0.03em;">${LEETCODE_STATS.solved} Problems Solved</div>
          <div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">${LEETCODE_STATS.easy.solved} Easy · ${LEETCODE_STATS.medium.solved} Medium · ${LEETCODE_STATS.hard.solved} Hard · ${LEETCODE_STATS.githubContributions} GitHub contributions</div>
        </div>
        <div class="stack-list">
          <span class="stack-tag">C: 118</span>
          <span class="stack-tag">C++: 5</span>
          <span class="stack-tag">CSE 109 / 110</span>
        </div>
      </div>
      <div class="work-kicker">Software · Algorithms</div>
      <h3 class="work-title">LeetCode Submissions Archive</h3>
      <p class="work-desc">
        Public C/C++ problem-solving repository backed by 222 yearly LeetCode submissions and a 61-day active practice streak.
      </p>
      <div class="work-links">
        <a class="inline-link" href="${PROFILE.links.githubLeetcodeRepo}" target="_blank" rel="noopener noreferrer">Open GitHub repo ↗</a>
        <a class="inline-link" href="./projects.html#dsa">Telemetry breakdown →</a>
      </div>
    </article>
  `;

  $("#homeJourney").innerHTML = `
    <div>
      <div class="eyebrow">Admission Journey</div>
      <h2 class="section-h2" style="margin-top:8px;">How the grit paid off</h2>
      <p class="work-desc" style="margin-top:12px;">
        After completing HSC (GPA 5.00) at BPATC School &amp; College, I earned merit positions across 8 engineering and public universities before joining BUET EEE in June/July 2026.
      </p>
      <div style="margin-top:18px;">
        <a class="inline-link" href="./academics.html">See all 8 university merits →</a>
      </div>
    </div>

    <div class="ranks-strip">
      <div class="rank-cell">
        <div class="rank-uni">BUET</div>
        <div class="rank-num num">346th</div>
        <div class="rank-sub">EEE Allocated</div>
      </div>
      <div class="rank-cell">
        <div class="rank-uni">MIST</div>
        <div class="rank-num num">58th</div>
        <div class="rank-sub">Engineering</div>
      </div>
      <div class="rank-cell">
        <div class="rank-uni">RUET</div>
        <div class="rank-num num">185th</div>
        <div class="rank-sub">Engineering</div>
      </div>
    </div>
  `;

  $("#homeTeaching").innerHTML = `
    <div class="teaching-split">
      <div>
        <div class="eyebrow">Teaching &amp; Mentorship</div>
        <h2 class="section-h2" style="margin-top:8px;">Helping students <em>master STEM</em></h2>
      </div>
      <div>
        <p class="work-desc">
          Alongside my first-year BUET coursework, I have spent nearly 1 year mentoring students offline in Savar and online—focusing on first-principles reasoning instead of rote formulas.
        </p>
        <div class="link-stack">
          <a class="stack-row-link" href="./mentorship.html">
            <span>Engineering &amp; Varsity Admission · Higher Math, Physics, Chemistry</span>
            <span>→</span>
          </a>
          <a class="stack-row-link" href="./mentorship.html">
            <span>HSC (Class 11–12) · Higher Math, Physics, Chemistry, ICT</span>
            <span>→</span>
          </a>
          <a class="stack-row-link" href="./mentorship.html">
            <span>SSC &amp; Junior (Class 6–10) · Mathematics &amp; Science Foundations</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </div>
  `;
}

/* ---------- PAGE: PROJECTS & DSA ---------- */
function renderProjectsPage() {
  const featuredList = PROJECTS.filter((p) => p.featured);
  $("#featuredRepoContainer").innerHTML = featuredList
    .map((item) => {
      const linksHtml = [];
      if (item.url) {
        linksHtml.push(
          `<a class="inline-link" href="${item.url}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>`
        );
      }
      if (item.secondaryUrl) {
        linksHtml.push(
          `<a class="inline-link" href="${item.secondaryUrl}" target="_blank" rel="noopener noreferrer">${item.secondaryLabel} ↗</a>`
        );
      }
      const footerRight = linksHtml.length
        ? `<div style="display:flex;gap:14px;flex-wrap:wrap;">${linksHtml.join("")}</div>`
        : `<span style="font-size:0.78rem;color:var(--text-dim);">Arduino Uno · 400 kHz I2C</span>`;

      return `
        <article class="card interactive project-card">
          <div>
            <div class="project-top">
              <span class="badge accent">${item.tag}</span>
              <span class="badge">${item.status}</span>
            </div>
            <h3 class="project-title" style="margin-top:12px;">${item.title}</h3>
            <p class="work-desc" style="margin-top:8px;">${item.summary}</p>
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
        <a class="inline-link" href="${PROFILE.links.leetcode}" target="_blank" rel="noopener noreferrer">Open Profile ↗</a>
      </div>
      <div class="progress-track" aria-label="Difficulty breakdown">
        <div class="seg-easy" style="width:${easyPct}%"></div>
        <div class="seg-med" style="width:${medPct}%"></div>
        <div class="seg-hard" style="width:${hardPct}%"></div>
      </div>
      <div class="legend-row">
        <span><span class="dot" style="background:#22d3ee;"></span>Easy <strong>${s.easy.solved}</strong></span>
        <span><span class="dot" style="background:#a3e635;"></span>Medium <strong>${s.medium.solved}</strong></span>
        <span><span class="dot" style="background:#8b5cf6;"></span>Hard <strong>${s.hard.solved}</strong></span>
      </div>
      <div class="stack-list" style="margin-top:16px;">
        ${s.languages.map((l) => `<span class="stack-tag">${l.name}: ${l.count} solved</span>`).join("")}
        <span class="stack-tag">${s.badge}</span>
      </div>
    </div>

    <div class="card">
      <div class="project-top" style="margin-bottom:14px;">
        <span class="badge violet">Consistency</span>
        <span class="badge">Past 12 Months</span>
      </div>
      <div class="stat-kv-grid">
        <div class="stat-kv"><div class="k">LeetCode Submissions</div><div class="v num">${s.submissionsYear}</div></div>
        <div class="stat-kv"><div class="k">GitHub Contributions</div><div class="v num">${s.githubContributions}</div></div>
        <div class="stat-kv"><div class="k">Active Days</div><div class="v num">${s.activeDays}</div></div>
        <div class="stat-kv"><div class="k">Max Streak</div><div class="v num">${s.maxStreak} days</div></div>
      </div>
    </div>
  `;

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
            <span class="badge olive">${p.tag}</span>
            <span class="badge">${p.status}</span>
          </div>
          <h3 class="project-title" style="margin-top:10px;">${p.title}</h3>
          <p class="work-desc" style="margin-top:8px;">${p.summary}</p>
          <ul class="project-bullets" style="margin-top:10px;">
            ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </div>
        <div class="project-footer">
          <div class="stack-list">
            ${p.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
          </div>
          <span style="font-size:0.76rem;color:var(--text-dim);">Proteus VSM Simulation</span>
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
      <div class="record-row">
        <div class="record-period">${e.period}</div>
        <div class="record-body">
          <h3>${e.institution}</h3>
          <div class="deg">${e.degree}</div>
          <p>${e.detail}</p>
        </div>
      </div>
    `
  ).join("");

  $("#meritsTableWrap").innerHTML = `
    <table class="result-table">
      <thead>
        <tr>
          <th>University</th>
          <th>Unit / Program</th>
          <th>Merit Rank</th>
          <th>Status / Notes</th>
        </tr>
      </thead>
      <tbody>
        ${ADMISSION_MERITS.map(
          (m) => `
          <tr class="${m.university === "BUET" ? "buet-row" : ""}">
            <td><strong>${m.university}</strong></td>
            <td>${m.unit}</td>
            <td class="rank-col num">${m.rank}</td>
            <td style="color:var(--text-muted);">${m.note}</td>
          </tr>
        `
        ).join("")}
      </tbody>
    </table>
  `;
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
            <span style="font-size:0.76rem;color:var(--text-dim);">${l.subjects.length} ${l.subjects.length === 1 ? "subject" : "subjects"}</span>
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
      <p class="work-desc">${active.focus}</p>
      <div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
        <span style="font-size:0.82rem;color:var(--text-muted);">${MENTORSHIP.location}</span>
        <a class="inline-link" href="https://wa.me/${PROFILE.links.whatsappIntl}" target="_blank" rel="noopener noreferrer">Message on WhatsApp ↗</a>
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
        <p class="work-desc" style="margin-top:12px;color:var(--text);">${pillar}</p>
      </div>
    `
    )
    .join("");
}

/* ---------- PAGE: CV ---------- */
function renderCvPage() {
  $("#cvSheet").innerHTML = `
    <div class="cv-head">
      <div class="cv-head-left">
        <img class="cv-avatar" src="./assets/avatar-pro.jpg" alt="${PROFILE.name}" />
        <div>
          <h2 style="margin:0;font-size:1.4rem;letter-spacing:-0.02em;">${PROFILE.name}</h2>
          <div style="font-size:0.9rem;color:var(--text-muted);margin-top:2px;">${PROFILE.headline}</div>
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
          <p class="work-desc">${PROFILE.bio}</p>
        </div>

        <div class="cv-block">
          <h3 class="cv-label">Education</h3>
          ${EDUCATION.map(
            (e) => `
            <div style="margin-bottom:13px;">
              <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <strong style="font-size:0.9rem;">${e.institution}</strong>
                <span style="font-size:0.76rem;color:var(--accent-2);font-weight:600;">${e.period}</span>
              </div>
              <div style="font-size:0.84rem;color:var(--text);">${e.degree}</div>
              <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px;">${e.detail}</div>
            </div>
          `
          ).join("")}
        </div>

        <div class="cv-block">
          <h3 class="cv-label">Projects &amp; Lab Simulations</h3>
          <div style="margin-bottom:12px;">
            <strong style="font-size:0.88rem;">LeetCode Submissions Archive (github.com/AH-Jaber/LeetCode)</strong>
            <div style="font-size:0.81rem;color:var(--text-muted);margin-top:2px;">
              122 problems solved (94 Easy, 25 Medium, 3 Hard) · 222 yearly submissions · 50 Days Badge 2026 · Primary languages: C (118), C++ (5).
            </div>
          </div>
          <div style="margin-bottom:12px;">
            <strong style="font-size:0.88rem;">Arduino Uno OLED Lyric &amp; FX Visualizer (Hardware Build)</strong>
            <div style="font-size:0.81rem;color:var(--text-muted);margin-top:2px;">
              128×64 I2C SSD1306 OLED (400 kHz) running 33 PROGMEM-stored scenes, 16×16 bat/moon sprites, 7 visual FX modes, and a 16-bar equalizer (audio synced via CapCut).
            </div>
          </div>
          <div>
            <strong style="font-size:0.88rem;">Proteus ISIS &amp; Arduino Beginner Labs (5 Simulations)</strong>
            <div style="font-size:0.81rem;color:var(--text-muted);margin-top:2px;">
              PIR Motion Detector, 16×2 Character LCD Interfacing, Analog Signal Acquisition, Digital Signal Input Capture, and LED Blink Timing Control.
            </div>
          </div>
        </div>

        <div class="cv-block">
          <h3 class="cv-label">Teaching &amp; Academic Mentorship</h3>
          <strong style="font-size:0.88rem;">Private STEM Mentor (${MENTORSHIP.experience})</strong>
          <div style="font-size:0.81rem;color:var(--text-muted);margin-top:3px;">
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
              <div style="display:flex;justify-content:space-between;font-size:0.85rem;">
                <strong>${s.name}</strong>
                <span style="font-size:0.74rem;color:var(--text-dim);">${s.level}</span>
              </div>
              <div style="font-size:0.78rem;color:var(--text-muted);">${s.context}</div>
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
              <strong style="font-size:0.85rem;">${r.name}</strong>
              <div style="font-size:0.78rem;color:var(--text-muted);">${r.goal}</div>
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
              <div style="padding:7px 9px;border:1px solid var(--line);border-radius:6px;font-size:0.78rem;">
                <span style="color:var(--text-dim);">${m.university}</span><br/>
                <strong class="num">${m.rank}</strong>
              </div>
            `
            ).join("")}
          </div>
        </div>
      </div>
    </div>
  `;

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
