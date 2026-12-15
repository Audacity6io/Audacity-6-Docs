/* Audacity6 Documentation — Shared Shell, Navigation, Tabs & Clipboard */
(function () {
  const NAV_GROUPS = [
    {
      label: "Documentation",
      items: [
        { id: "index", href: "index.html", label: "Overview & Quickstart", icon: "home" },
        { id: "sdk", href: "sdk.html", label: "Rust SDK & Mod Loader", icon: "code" },
        { id: "multiplayer", href: "multiplayer.html", label: "Multiplayer & Server", icon: "network" },
      ],
    },
    {
      label: "Interactive Reference",
      items: [
        { id: "natives", href: "natives.html", label: "Native Reference", badge: "6,829", icon: "terminal" },
        { id: "hashes", href: "hashes.html", label: "Audio & Hash Dictionary", badge: "37.7k", icon: "audio" },
        { id: "voices", href: "voices.html", label: "Voices & Speech", badge: "160.8k", icon: "mic" },
        { id: "animations", href: "animations.html", label: "Police Animations", badge: "135+", icon: "film" },
      ],
    },
    {
      label: "Runtime & Tooling",
      items: [
        { id: "architecture", href: "architecture.html", label: "Crates, Offsets & ABI", icon: "layers" },
        { id: "tools", href: "tools.html", label: "CLI, Tools & Env Vars", icon: "wrench" },
        { id: "ai-agents", href: "ai-agents.html", label: "For AI Agents", badge: "llms.txt", icon: "spark" },
      ],
    },
    {
      label: "Official Links",
      items: [
        { id: "ext-launcher", href: "https://github.com/Audacity6L/Audacity-6-Launcher-Built", label: "Launcher (GitHub)", external: true, icon: "external" },
        { id: "ext-modloader", href: "https://github.com/Audacity6L/Audacity-6-Modloader", label: "Modloader / API", external: true, icon: "external" },
        { id: "ext-discord", href: "https://discord.gg/USJFxrpCM4", label: "Discord Community", external: true, icon: "chat" },
      ],
    },
  ];

  const ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><circle cx="5" cy="19" r="3"/><circle cx="19" cy="19" r="3"/><path d="M10.5 7.5 6.5 16.5"/><path d="M13.5 7.5 17.5 16.5"/></svg>',
    terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    audio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  };

  function renderSidebar() {
    const activePage = document.body.dataset.page || "index";
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    const groupsHtml = NAV_GROUPS.map((g) => {
      const links = g.items
        .map((item) => {
          const active = item.id === activePage ? " active" : "";
          const badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : "";
          const extAttrs = item.external ? ' target="_blank" rel="noopener"' : "";
          return `<a class="nav-link${active}" href="${item.href}"${extAttrs}>${ICONS[item.icon] || ""}<span>${item.label}</span>${badge}</a>`;
        })
        .join("");
      return `<div class="nav-group"><div class="nav-group-label">${g.label}</div>${links}</div>`;
    }).join("");

    sidebar.innerHTML = `
      <a class="sidebar-brand" href="index.html">
        <img src="assets/logo-icon.png" alt="Audacity6">
        <div>
          <div class="brand-title">AUDACITY</div>
          <div class="brand-sub">Rust SDK Docs &bull; 1.0.2.1</div>
        </div>
      </a>
      <nav class="sidebar-nav" aria-label="Primary documentation navigation">
        ${groupsHtml}
      </nav>
      <div class="sidebar-footer">
        <div class="status-row">
          <span class="status-dot"></span>
          <span>Target: Build 1.0.2.1</span>
        </div>
        <div class="status-meta">scarlett-x64 &bull; 55 NS &bull; Rust SDK</div>
      </div>
    `;
  }

  function renderBottomBar() {
    const bar = document.getElementById("bottomBar");
    if (!bar) return;
    const title = document.body.dataset.barTitle || "AUDACITY6 DOCUMENTATION";
    const sub = document.body.dataset.barSub || "GTA VI Rust Scripting, 6,829 Natives & 133,839 JOAAT Hashes";
    bar.innerHTML = `
      <div class="bottom-bar-left">
        <span class="bottom-bar-stripe"></span>
        <div style="min-width:0">
          <div class="bottom-bar-title">${title}</div>
          <div class="bottom-bar-sub">${sub}</div>
        </div>
      </div>
      <div class="bottom-bar-right">
        <a href="ai-agents.html" style="color:var(--accent-blush);font-weight:600">AI / llms.txt</a>
        <a href="https://discord.gg/USJFxrpCM4" target="_blank" rel="noopener" style="color:var(--text-muted)">Discord</a>
        <span>Please credit <strong style="color:var(--text-secondary)">Audacity6</strong></span>
        <span><kbd>/</kbd> Search</span>
      </div>
    `;
  }

  function wireMobileDrawer() {
    const btn = document.getElementById("mobileMenuBtn");
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (!btn || !sidebar || !backdrop) return;

    const toggle = (open) => {
      sidebar.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
    };
    btn.addEventListener("click", () => toggle(!sidebar.classList.contains("open")));
    backdrop.addEventListener("click", () => toggle(false));
  }

  function wireCopyButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-target], [data-copy-text]");
      if (!btn) return;
      let text = btn.getAttribute("data-copy-text");
      if (text === null) {
        const block = btn.closest(".code-block");
        const pre = block ? block.querySelector("pre") : null;
        text = pre ? pre.innerText : "";
      }
      copyToClipboard(text, btn);
    });
  }

  function copyToClipboard(text, btn) {
    const done = () => {
      if (!btn) return;
      const orig = btn.dataset.origLabel || btn.textContent;
      btn.dataset.origLabel = orig;
      btn.textContent = "Copied";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove("copied");
      }, 1300);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    cb();
  }

  function wireTabs() {
    document.querySelectorAll("[data-tabs]").forEach((group) => {
      const btns = group.querySelectorAll(".tab-btn");
      const panels = group.querySelectorAll(".tab-panel");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.tab;
          btns.forEach((b) => b.classList.toggle("active", b === btn));
          panels.forEach((p) => p.classList.toggle("active", p.dataset.panel === target));
        });
      });
    });
  }

  function wireSearchShortcut() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        const search = document.querySelector(".search-input");
        if (search) {
          e.preventDefault();
          search.focus();
          search.select();
        }
      }
    });
  }

  window.AudacityDocs = { copyToClipboard };

  document.addEventListener("DOMContentLoaded", () => {
    renderSidebar();
    renderBottomBar();
    wireMobileDrawer();
    wireCopyButtons();
    wireTabs();
    wireSearchShortcut();
  });
})();
