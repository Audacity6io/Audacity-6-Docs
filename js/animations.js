/* Interactive Explorer for Curated Police Animations (A6-VCPD/docs/anims-police.md) */
(function () {
  const allAnims = Array.isArray(window.ANIMS_POLICE_DATA) ? window.ANIMS_POLICE_DATA : [];
  const stats = window.ANIMS_POLICE_STATS || {};

  const CATEGORIES = [
    { id: "all", label: "All Curated", badge: "badge-muted" },
    { id: "arrest", label: "Arrest & Grapple", badge: "badge-rose" },
    { id: "radio", label: "Police Radio", badge: "badge-sky" },
    { id: "flashlight", label: "Flashlight", badge: "badge-amber" },
    { id: "surrender", label: "Surrender", badge: "badge-green" },
    { id: "searching", label: "Cop Searching", badge: "badge-sky" },
    { id: "documents", label: "ID, Plate & Documents", badge: "badge-muted" },
  ];

  const badgeMap = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.badge]));

  const pillsEl = document.getElementById("animPills");
  const searchEl = document.getElementById("animSearch");
  const statsEl = document.getElementById("animStats");
  const resultsEl = document.getElementById("animResults");

  let activeCat = "all";
  let query = "";

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderPills() {
    pillsEl.innerHTML = CATEGORIES.map((c) => {
      const count = c.id === "all" ? allAnims.length : (stats[c.id] || 0);
      const active = c.id === activeCat ? " active" : "";
      return `<button class="pill-btn${active}" data-cat="${c.id}"><span>${c.label}</span><span class="pill-count">${count}</span></button>`;
    }).join("");
  }

  function render() {
    const q = query.trim().toLowerCase();
    const list = allAnims.filter((item) => {
      if (activeCat !== "all" && item.cat !== activeCat) return false;
      if (!q) return true;
      return (
        item.dict.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.clips.some((cl) => cl.toLowerCase().includes(q))
      );
    });

    statsEl.textContent = `${list.length} / ${allAnims.length} curated dictionaries`;

    if (list.length === 0) {
      resultsEl.innerHTML = `<div class="callout"><div class="callout-title">No Matching Dictionaries</div><p>Try clearing your filter or checking the full local 52,417-dictionary index at <code>mods\\a6config\\a6_vcpd\\anim_index.tsv</code>.</p></div>`;
      return;
    }

    resultsEl.innerHTML = list
      .map((item) => {
        const firstClip = item.clips[0] || "idle";
        const rustSnippet = `natives::streaming::request_anim_dict("${item.dict}");\n// Clip: "${firstClip}"`;
        const clipsText = item.clips.length
          ? item.clips.join("  ") + (item.more ? "  ..." : "")
          : "(no clip names carved — inspect anim_index.tsv)";
        const bClass = badgeMap[item.cat] || "badge-muted";
        return `
          <article class="native-card">
            <div class="native-head">
              <span class="badge ${bClass}">${esc(item.cat)}</span>
              <span class="native-name">${esc(item.dict)}</span>
              <span class="native-id">${item.clips.length}${item.more ? "+" : ""} clips</span>
            </div>
            <div class="native-sig">${esc(clipsText)}</div>
            <div class="native-actions">
              <button class="copy-btn" data-copy-text="${esc(item.dict)}">Copy Dict</button>
              <button class="copy-btn" data-copy-text="${esc(firstClip)}">Copy Clip (${esc(firstClip)})</button>
              <button class="copy-btn" data-copy-text="${esc(rustSnippet)}">Copy Rust</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  pillsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    renderPills();
    render();
  });

  let timer = null;
  searchEl.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      query = searchEl.value;
      render();
    }, 100);
  });

  renderPills();
  render();
})();
