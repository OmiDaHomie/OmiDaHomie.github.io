/**
 * Portfolio configuration — update YOUR_USERNAME once and all links update automatically.
 */
const PORTFOLIO_CONFIG = {
  displayName: "Vlad-Tudor Igna",
  githubUsername: "OmiDaHomie",
  bio: "I build self-contained, local-first applications across Web, Android, Windows, and P2P game modding — prioritizing clean architecture, zero unnecessary bloat, and thoughtful user experience.",
};

const PROJECTS = [
  {
    id: "neuropath",
    title: "NeuroPath",
    category: "web",
    platform: "Web App",
    accent: "indigo",
    repoName: "neuropath",
    description:
      "An interactive visual learning workspace tailored for ADHD brains — turning dense subjects into navigable knowledge graphs, micro-chunked lessons, and active recall exercises.",
    highlights: [
      "Interactive Knowledge Graph & Explore Galaxy view with Focus Header and Parking Lot drawer",
      "Bionic text reader, micro-chunk reader, visual concept cards, and guided learning paths",
      "Built-in starter maps covering ADHD Brain Science, AI/ML, Web Dev, Systems Thinking, and Personal Finance",
    ],
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Lucide Icons"],
    safetyBadge: "100% Client-Side",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="18" r="3"/><circle cx="12" cy="6" r="3"/><circle cx="18" cy="14" r="3"/><path d="M8.5 15.8 10.7 8.8M13.8 8.4l2.7 3.4"/></svg>`,
  },
  {
    id: "tasklock-android",
    title: "TaskLock (Android)",
    category: "android",
    platform: "Android",
    accent: "emerald",
    repoName: "tasklock-android",
    description:
      "A native Android productivity app that blocks distracting apps via an AccessibilityService until all of your scheduled daily tasks are marked complete.",
    highlights: [
      "Real-time foreground app interception using Android AccessibilityService & full-screen lock overlay",
      "Offline-first persistence with Room database and Jetpack DataStore preferences",
      "Modern Material 3 UI built entirely in Jetpack Compose with MVVM architecture",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "AccessibilityService"],
    safetyBadge: "Offline-First",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  },
  {
    id: "tasklock-desktop",
    title: "TaskLock Desktop",
    category: "windows",
    platform: "Windows",
    accent: "amber",
    repoName: "tasklock-desktop",
    description:
      "A minimalist, dark-mode-first Windows desktop companion that blocks distracting .exe applications until today's tasks are finished — built with zero third-party packages.",
    highlights: [
      "Zero external dependencies: built solely on Python standard library (tkinter, sqlite3, ctypes, winreg)",
      "Active window & process monitoring via native Win32 API bindings",
      "Includes dark-mode UI, app selector, blocking overlay, progress view, and unit test suite",
    ],
    stack: ["Python 3", "Tkinter", "SQLite", "Win32 API", "unittest"],
    safetyBadge: "Zero Dependencies",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>`,
  },
  {
    id: "fear-and-hunger-coop",
    title: "Fear & Hunger Co-op Mod",
    category: "modding",
    platform: "Game Mod",
    accent: "rose",
    repoName: "fear-and-hunger-coop",
    description:
      "A peer-to-peer WebRTC multiplayer co-op mod for Fear & Hunger featuring room-code matchmaking (no VPN/Hamachi required) and host-authoritative combat synchronization.",
    highlights: [
      "Zero-config room-code WebRTC networking built with pure ES5 PeerJS for RPG Maker compatibility",
      "Class selection lockout (no duplicate classes), anti-recruitment logic, and cross-room sprite persistence",
      "Simultaneous battle entry, party state sync, and deterministic host-authoritative enemy AI",
    ],
    stack: ["JavaScript (ES5)", "WebRTC", "PeerJS", "RPG Maker MV", "PowerShell"],
    safetyBadge: "Mod Patch Only",
    icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  },
];

function getGithubProfileUrl() {
  return `https://github.com/${PORTFOLIO_CONFIG.githubUsername}`;
}

function getRepoUrl(repoName) {
  return `https://github.com/${PORTFOLIO_CONFIG.githubUsername}/${repoName}`;
}

function applyConfig() {
  document.querySelectorAll('[data-bind="displayName"]').forEach((el) => {
    el.textContent = PORTFOLIO_CONFIG.displayName;
  });
  document.querySelectorAll('[data-bind="bio"]').forEach((el) => {
    el.textContent = PORTFOLIO_CONFIG.bio;
  });
  document.querySelectorAll('[data-bind-href="githubProfileUrl"]').forEach((el) => {
    el.setAttribute("href", getGithubProfileUrl());
  });
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const filtered =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card" data-category="${project.category}">
        <div class="project-top">
          <div class="project-icon ${project.accent}" aria-hidden="true">
            ${project.icon}
          </div>
          <span class="platform-badge">${project.platform}</span>
        </div>

        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>

        <ul class="feature-list">
          ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
        </ul>

        <ul class="tag-list" aria-label="Technologies used">
          ${project.stack.map((tech) => `<li>${tech}</li>`).join("")}
        </ul>

        <div class="project-footer">
          <a
            class="card-link"
            href="${getRepoUrl(project.repoName)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Repository
            <span aria-hidden="true">&rarr;</span>
          </a>
          <span class="safety-note">${project.safetyBadge}</span>
        </div>
      </article>
    `
    )
    .join("");
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter || "all");
    });
  });
}

function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  renderProjects("all");
  initFilters();
  initTheme();
});
