const GITHUB = "https://github.com/OmiDaHomie/";

const PROJECTS = [
  {
    id: "mochi", title: "Mochi", kind: "windows", platform: "Windows and phone", data: "Stays on your PC", layout: "wide", open: true,
    image: ["mochi.webp", "Mochi's home screen, with its pixel art mascot and today's tasks", 1400, 902],
    phoneImage: "mochi-phone.webp",
    description: "An AI assistant that runs on your own PC through Ollama. Chat, notes, tasks, reminders, voice and Windows control in one app, which also opens on your phone.",
    points: [
      "Before it acts, it shows the exact text and the window it goes to",
      "One emergency stop works on every device",
      "Same chats, photos and tasks on PC and phone",
      "224 automated tests, one of which types into real Windows windows",
    ],
    how: "A single Node.js server with built-in SQLite, bound to 127.0.0.1 by default. Every PC and browser action the model asks for passes one gate: emergency stop, blocklist for password managers and banks, and an audit log. Text you didn't write, like a web page or email, makes PC actions ask first. Common commands skip the model.",
    uses: ["TypeScript", "React", "Electron", "SQLite", "Ollama", "Whisper"],
  },
  {
    id: "omi-os", title: "Omi OS", kind: "linux", platform: "Linux", data: "Open source", layout: "half",
    image: ["omi-os.webp", "The Omi OS desktop, with a terminal, dock, calendar and shortcut list", 1024, 539],
    description: "An Arch Linux desktop with the speed of a tiling window manager and mouse controls that feel like Windows. It boots from its own ISO.",
    points: [
      "Its own top bar, dock, control center, launcher and widgets, built in Quickshell",
      "One click switches between tiled and floating windows",
      "Sliders for corners, gaps and blur, and a three-step installer",
    ],
    how: "The sliders write normal Hyprland settings to runtime.conf, so you can still edit the files by hand. System readings run with strict timeouts to keep the desktop responsive.",
    uses: ["Arch Linux", "Hyprland", "Quickshell", "ArchISO", "Bash", "Docker"],
  },
  {
    id: "neuropath", title: "NeuroPath", kind: "web", platform: "Web", data: "Stays in your browser", layout: "half", live: "https://omidahomie.github.io/neuropath/",
    image: ["neuropath.webp", "A NeuroPath map of machine learning topics, joined by arrows", 1200, 900],
    description: "A learning space for ADHD brains. It turns a dense subject into a map you can walk through, with short lessons and recall exercises.",
    points: [
      "A knowledge map with a parking lot for stray thoughts",
      "A bionic reader, small reading chunks and visual concept cards",
      "Starter maps for ADHD science, AI, web development, systems thinking and personal finance",
    ],
    how: "Everything runs in the browser. An optional Gemini key stays in local storage and is removed from exports, and maps still work offline without one.",
    uses: ["React", "TypeScript", "Vite", "Tailwind CSS"],
  },
  {
    id: "tasklock-android", title: "TaskLock for Android", kind: "android", platform: "Android", data: "Works offline",
    description: "Blocks the apps that distract you until today's tasks are done.",
    points: [
      "A lock screen appears the moment a blocked app opens",
      "Tasks and settings are stored on the phone",
      "Built with Material 3 and Jetpack Compose",
    ],
    how: "It uses Android's AccessibilityService instead of checking on a timer, so it reacts almost at once and uses little battery.",
    uses: ["Kotlin", "Jetpack Compose", "Material 3", "Room"],
  },
  {
    id: "tasklock-desktop", title: "TaskLock for Windows", kind: "windows", platform: "Windows", data: "Works offline",
    description: "Blocks the programs that distract you until today's tasks are done.",
    points: [
      "Only Python's standard library, nothing else to install",
      "Watches windows and programs through the Windows API",
      "App picker, blocking screen, progress view and unit tests",
    ],
    how: "Python's standard library and the Windows API replace Electron or PyQt. That keeps memory use small, at the cost of some polish in the controls.",
    uses: ["Python 3", "Tkinter", "SQLite", "Win32 API"],
  },
];

const TOOLS = [
  ["Web", "React 18, TypeScript, Vite, Tailwind CSS, HTML and CSS", ["mochi", "neuropath"]],
  ["Android", "Kotlin, Jetpack Compose, Material 3, Room, DataStore, AccessibilityService", ["tasklock-android"]],
  ["Windows", "Python 3, Tkinter, SQLite, Win32 API, winreg, Electron, UI Automation, Ollama, faster-whisper", ["mochi", "tasklock-desktop"]],
  ["Linux", "Arch Linux, ArchISO, Hyprland, Quickshell, Bash, Docker", ["omi-os"]],
  ["Modding and P2P", "JavaScript, WebRTC, PeerJS, host-authoritative sync, Git, PowerShell", []],
];

const FILTERS = [["all", "All"], ["web", "Web"], ["android", "Android"], ["windows", "Windows"], ["linux", "Linux"]];
let filter = "all";
const $ = (s) => document.querySelector(s);
const link = (href, text, label) => `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}">${text}</a>`;
const links = (p) =>
  (p.live ? link(p.live, "Open it", `Open ${p.title}`) : "") + link(GITHUB + p.id, "Code on GitHub", `${p.title} on GitHub`);

function card(p) {
  // On its own after filtering, a project with a picture gets the wide layout
  const layout = p.image ? (filter === "all" ? p.layout : "wide") : "plain";
  // Projects without a picture show their points instead
  const open = p.open || !p.image;
  const points = `<ul class="points">${p.points.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const [src, alt, w, h] = p.image || [];
  const shot = p.image
    ? `<div class="shot"><picture>${p.phoneImage ? `<source media="(max-width: 820px)" srcset="./assets/${p.phoneImage}">` : ""}<img src="./assets/${src}" alt="${alt}" width="${w}" height="${h}" style="height:${layout === "wide" ? "auto" : "100%"}"></picture></div>`
    : "";
  return `<article class="p ${layout}" id="${p.id}">
    <div class="title"><h3>${p.title}</h3>${p.image ? `<p class="where">${p.platform}</p>` : ""}</div>
    ${shot}<div class="text">
    <p class="desc">${p.description}</p>
    ${open ? points : ""}
    <p class="uses">${p.uses.join(", ")}</p>
    <div class="foot"><div class="links">${links(p)}</div><details class="more"><summary>How it works</summary>${open ? "" : points}<p>${p.how}</p></details></div>
  </div></article>`;
}

function render() {
  const shown = PROJECTS.filter((p) => filter === "all" || p.kind === filter);
  $(".filters").innerHTML = FILTERS.map(([id, label]) => `<button type="button" data-filter="${id}" aria-pressed="${id === filter}">${label}</button>`).join("");
  const plain = shown.filter((p) => !p.image);
  $("#gallery").innerHTML =
    shown.filter((p) => p.image).map(card).join("") +
    (plain.length ? `<div class="panel ${plain.length === 1 ? "one" : ""}">${plain.map(card).join("")}</div>` : "");
  $("#table").innerHTML = `<table><thead><tr><th>Project</th><th>Runs on</th><th>Built with</th><th>Your data</th><th>Links</th></tr></thead><tbody>${shown
    .map((p) => `<tr><td>${p.title}</td><td>${p.platform}</td><td>${p.uses.slice(0, 3).join(", ")}</td><td>${p.data}</td><td><div class="links" style="margin:0">${links(p)}</div></td></tr>`)
    .join("")}</tbody></table>`;
}

$(".filters").addEventListener("click", (e) => {
  const id = e.target.closest("button")?.dataset.filter;
  if (!id) return;
  filter = id;
  render();
  $(`[data-filter="${id}"]`).focus();
});
document.querySelectorAll("[data-view]").forEach((b) =>
  b.addEventListener("click", () => {
    document.querySelectorAll("[data-view]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("#gallery").hidden = b.dataset.view !== "gallery";
    $("#table").hidden = b.dataset.view !== "table";
  }),
);

$("#tool-list").innerHTML = TOOLS.map(([name, items, used]) => {
  const names = used.map((id) => `<a href="#${id}">${PROJECTS.find((p) => p.id === id).title}</a>`).join(", ");
  return `<div><dt>${name}</dt><dd>${items}</dd>${names ? `<dd class="in">In ${names}</dd>` : ""}</div>`;
}).join("");

const store = { get: () => { try { return localStorage.getItem("portfolio-theme"); } catch { return null; } }, set: (v) => { try { localStorage.setItem("portfolio-theme", v); } catch { /* private window */ } } };
const setTheme = (t) => {
  document.documentElement.dataset.theme = t;
  $("#theme").setAttribute("aria-label", `Switch to ${t === "dark" ? "light" : "dark"} theme`);
};
if (["light", "dark"].includes(store.get())) setTheme(store.get());
$("#theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  store.set(next);
});
$("#year").textContent = new Date().getFullYear();
render();
