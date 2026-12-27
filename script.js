/**
 * Portfolio configuration — update once and all links update automatically.
 */
const PORTFOLIO_CONFIG = {
  displayName: "Vlad-Tudor Igna",
  githubUsername: "OmiDaHomie",
  bio: "Building calm, local-first software across Web, Android, Windows, and P2P game modding — prioritizing thoughtful UX, clean architecture, and zero unnecessary bloat.",
};

const PROJECTS = [
  {
    id: "mochi",
    title: "Mochi",
    category: "windows",
    platform: "Windows + AI",
    pillClass: "pill-amber",
    repoName: "mochi",
    description:
      "A private AI assistant that runs entirely on your own PC through Ollama. Chat, notes, tasks, reminders, voice and Windows control in one app, which also opens on your phone. It has a pixel art mascot in 9 flavours and makes no cloud AI calls.",
    highlights: [
      "Asks before it acts: each question shows the exact text and the window it goes to, and one emergency stop works on every device",
      "Mochi Live bar and on-screen guide for a second monitor, with voice control that works from inside a fullscreen game",
      "Same chats, photos and tasks on PC and phone, a model picker for anything installed in Ollama, and one-click updates",
      "224 automated tests, including one that types into real Windows windows, plus a click-through of the app in Chrome on every change",
    ],
    architecture:
      "A single Node.js server with built-in SQLite, bound to 127.0.0.1 by default. Every PC and browser action the model asks for passes one gate: kill switch, blocklist for password managers and banks, and an audit log. Text you didn't write, like a web page or email, makes PC actions ask first. Common commands skip the model, so they are instant.",
    stack: ["TypeScript", "React 18", "Electron", "Node / SQLite", "Ollama + Whisper"],
    safetyBadge: "100% Local AI",
  },
  {
    id: "omi-os",
    title: "Omi OS",
    category: "linux",
    platform: "Linux OS",
    pillClass: "pill-green",
    repoName: "omi-os",
    description:
      "A custom dark-mode Arch Linux desktop built on Hyprland and Quickshell QML — combining tiling window manager speed with Windows-familiar mouse controls, live visual customization, and a bootable ArchISO build.",
    highlights: [
      "Custom Quickshell QML desktop shell (TopBar, Dock, ControlCenter, Spotlight Launcher, Widgets, CheatSheet)",
      "1-click Auto-Tile ↔ Floating mode switch, Hyprland Studio live sliders, and 3-step Fedora-style installer",
      "Reproducible mkarchiso live ISO profile, Docker build pipeline, and browser-based interactive desktop simulator",
    ],
    architecture:
      "Quickshell QML controls persist standard Hyprland syntax to runtime.conf via hyprctl so GUI sliders never sacrifice dotfile hackability; telemetry commands run with strict timeouts to keep the shell responsive.",
    stack: ["Arch Linux", "Hyprland", "Quickshell (QML)", "ArchISO", "Bash / Docker"],
    safetyBadge: "Open Source ISO",
  },
  {
    id: "neuropath",
    title: "NeuroPath",
    category: "web",
    platform: "Web App",
    pillClass: "pill-green",
    repoName: "neuropath",
    liveUrl: "https://omidahomie.github.io/neuropath/",
    description:
      "An interactive visual learning workspace tailored for ADHD brains — turning dense subjects into navigable knowledge graphs, micro-chunked lessons, and active recall exercises.",
    highlights: [
      "Interactive Knowledge Graph & Explore Galaxy view with Focus Header and Parking Lot drawer",
      "Bionic text reader, micro-chunk reader, visual concept cards, and guided learning paths",
      "Starter maps for ADHD Brain Science, AI/ML, Web Dev, Systems Thinking, and Personal Finance",
    ],
    architecture:
      "100% client-side BYOK architecture: optional Gemini API keys stay strictly in browser localStorage and are stripped on JSON export, paired with deterministic offline sub-map fallbacks and an SSRF-hardened dev article extractor.",
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Lucide Icons"],
    safetyBadge: "100% Client-Side",
  },
  {
    id: "tasklock-android",
    title: "TaskLock (Android)",
    category: "android",
    platform: "Android",
    pillClass: "pill-blue",
    repoName: "tasklock-android",
    description:
      "A native Android productivity app that blocks distracting apps via an AccessibilityService until all of your scheduled daily tasks are marked complete.",
    highlights: [
      "Real-time foreground app interception using Android AccessibilityService & lock overlay",
      "Offline-first persistence with Room database and Jetpack DataStore preferences",
      "Modern Material 3 UI built in Jetpack Compose with MVVM architecture",
    ],
    architecture:
      "Chose Android AccessibilityService over polling UsageStatsManager for near-instant foreground app interception with minimal battery impact, backed by local Room + DataStore to work reliably offline.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "AccessibilityService"],
    safetyBadge: "Offline-First",
  },
  {
    id: "tasklock-desktop",
    title: "TaskLock Desktop",
    category: "windows",
    platform: "Windows",
    pillClass: "pill-amber",
    repoName: "tasklock-desktop",
    description:
      "A minimalist, dark-mode-first Windows desktop companion that blocks distracting .exe applications until today's tasks are finished — built with zero third-party packages.",
    highlights: [
      "Zero external dependencies: pure Python standard library (tkinter, sqlite3, ctypes, winreg)",
      "Active window & process monitoring via native Win32 API bindings",
      "Dark-mode UI, app selector, blocking overlay, progress view, and unit test suite",
    ],
    architecture:
      "Built exclusively on Python's standard library and native Win32 ctypes bindings instead of Electron/PyQt to keep memory footprint tiny and avoid third-party supply-chain bloat, trading richer widget polish for portability.",
    stack: ["Python 3", "Tkinter", "SQLite", "Win32 API", "unittest"],
    safetyBadge: "Zero Dependencies",
  },
  {
    id: "fear-and-hunger-coop",
    title: "Fear & Hunger Co-op Mod",
    category: "modding",
    platform: "Game Mod",
    pillClass: "pill-rose",
    repoName: "fear-and-hunger-coop",
    description:
      "A peer-to-peer WebRTC multiplayer co-op mod for Fear & Hunger featuring room-code matchmaking (no VPN/Hamachi required) and host-authoritative combat synchronization.",
    highlights: [
      "Zero-config room-code WebRTC networking built with pure ES5 PeerJS",
      "Class selection lockout, anti-recruitment logic, and cross-room sprite persistence",
      "Simultaneous battle entry, party state sync, and deterministic host-authoritative enemy AI",
    ],
    architecture:
      "Used WebRTC/PeerJS with room codes to eliminate port-forwarding/Hamachi friction, written in strict ES5 for RPG Maker MV engine compatibility, with host-authoritative combat AI to prevent RNG desyncs between peers.",
    stack: ["JavaScript (ES5)", "WebRTC", "PeerJS", "RPG Maker MV", "PowerShell"],
    safetyBadge: "Mod Patch Only",
  },
];

const STACK_GROUPS = [
  {
    label: "Web & UI",
    pillClass: "pill-green",
    items: [
      { name: "React 18", role: "Interactive UI" },
      { name: "TypeScript", role: "Type-safe frontend" },
      { name: "Vite", role: "Build & dev server" },
      { name: "Tailwind CSS", role: "Utility styling" },
      { name: "HTML5 / CSS3", role: "Semantic web" },
    ],
  },
  {
    label: "Android",
    pillClass: "pill-blue",
    items: [
      { name: "Kotlin", role: "Primary language" },
      { name: "Jetpack Compose", role: "Declarative UI" },
      { name: "Material 3", role: "Design system" },
      { name: "Room & DataStore", role: "Local storage" },
      { name: "AccessibilityService", role: "System hooks" },
    ],
  },
  {
    label: "Windows Desktop",
    pillClass: "pill-amber",
    items: [
      { name: "Python 3", role: "Zero-dep runtime" },
      { name: "Tkinter", role: "Native desktop UI" },
      { name: "SQLite", role: "Embedded database" },
      { name: "Win32 API (ctypes)", role: "Process monitor" },
      { name: "winreg", role: "Windows integration" },
      { name: "Electron & UI Automation", role: "Desktop companion & overlays" },
      { name: "Ollama & faster-whisper", role: "100% local LLM & voice" },
    ],
  },
  {
    label: "Linux & Systems",
    pillClass: "pill-green",
    items: [
      { name: "Arch Linux & ArchISO", role: "Bootable live ISO" },
      { name: "Hyprland", role: "Wayland compositor" },
      { name: "Quickshell (QML)", role: "Custom desktop shell" },
      { name: "Bash & Docker", role: "Installer & build pipeline" },
    ],
  },
  {
    label: "Modding & P2P",
    pillClass: "pill-rose",
    items: [
      { name: "JavaScript (ES5/ES6)", role: "Engine scripting" },
      { name: "WebRTC / PeerJS", role: "Room-code P2P" },
      { name: "Host-Authoritative Sync", role: "Combat state" },
      { name: "Git & PowerShell", role: "Packaging & CLI" },
    ],
  },
];

let currentFilter = "all";
let currentView = "gallery";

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

function getFilteredProjects() {
  return currentFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === currentFilter);
}

function renderProjects() {
  const filtered = getFilteredProjects();
  const countEl = document.getElementById("project-count");
  if (countEl) countEl.textContent = String(filtered.length);

  const galleryEl = document.getElementById("projects-gallery");
  const tableWrapEl = document.getElementById("projects-table-wrap");
  if (!galleryEl || !tableWrapEl) return;

  galleryEl.innerHTML = filtered
    .map(
      (project) => `
      <article class="gallery-card">
        <div class="card-cover">
          <span class="card-cover-icon">
            <span aria-hidden="true">❖</span>
            <span>${project.repoName}</span>
          </span>
          <span class="pill ${project.pillClass}">${project.platform}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${project.title}</h3>
          <p class="card-desc">${project.description}</p>
          <ul class="card-highlights">
            ${project.highlights.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          ${
            project.architecture
              ? `<details class="arch-toggle">
                  <summary>Architecture &amp; Tradeoffs</summary>
                  <p>${project.architecture}</p>
                </details>`
              : ""
          }
          <div class="pill-row" aria-label="Technologies">
            ${project.stack.map((tech) => `<span class="pill">${tech}</span>`).join("")}
          </div>
          <div class="card-footer">
            <div class="footer-links">
              <a
                class="repo-link"
                href="${getRepoUrl(project.repoName)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Repository →
              </a>
              ${
                project.liveUrl
                  ? `<a
                      class="live-link"
                      href="${project.liveUrl}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>`
                  : ""
              }
            </div>
            <span class="safety-tag">${project.safetyBadge}</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  tableWrapEl.innerHTML = `
    <table class="notion-table">
      <thead>
        <tr>
          <th>Project</th>
          <th>Platform</th>
          <th>Stack</th>
          <th>Privacy</th>
          <th>Link</th>
        </tr>
      </thead>
      <tbody>
        ${filtered
          .map(
            (project) => `
          <tr>
            <td><span class="table-project-name">${project.title}</span></td>
            <td><span class="pill ${project.pillClass}">${project.platform}</span></td>
            <td>
              <div class="pill-row">
                ${project.stack.slice(0, 3).map((t) => `<span class="pill">${t}</span>`).join("")}
              </div>
            </td>
            <td><span class="safety-tag">${project.safetyBadge}</span></td>
            <td>
              <a
                class="repo-link"
                href="${getRepoUrl(project.repoName)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Repo ↗
              </a>
            </td>
          </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
  `;

  if (currentView === "gallery") {
    galleryEl.classList.remove("is-hidden");
    tableWrapEl.classList.add("is-hidden");
  } else {
    galleryEl.classList.add("is-hidden");
    tableWrapEl.classList.remove("is-hidden");
  }
}

function renderStackGroups() {
  const container = document.getElementById("stack-groups");
  if (!container) return;

  container.innerHTML = STACK_GROUPS.map(
    (group) => `
    <details class="stack-group" open>
      <summary>
        <span class="pill ${group.pillClass}">${group.label}</span>
        <span class="group-count">${group.items.length}</span>
      </summary>
      <ul class="stack-items">
        ${group.items
          .map(
            (item) => `
          <li>
            <span class="stack-item-name">
              <span class="stack-item-dot" aria-hidden="true"></span>
              <span>${item.name}</span>
            </span>
            <span class="stack-item-role">${item.role}</span>
          </li>
        `
          )
          .join("")}
      </ul>
    </details>
  `
  ).join("");
}

function initControls() {
  document.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      currentFilter = btn.dataset.filter || "all";
      renderProjects();
    });
  });

  document.querySelectorAll(".view-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-tab").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      currentView = btn.dataset.view || "gallery";
      renderProjects();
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
  renderProjects();
  renderStackGroups();
  initControls();
  initTheme();
});
