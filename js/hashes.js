/* Interactive Audio & Hash Dictionary Explorer + Live JOAAT-32 Calculator */
(function () {
  const PAGE_SIZE = 100;
  const allHashes = Array.isArray(window.HASHES_DATA) ? window.HASHES_DATA : [];
  const stats = window.HASHES_STATS || {};

  const CATEGORIES = [
    { id: "audio", label: "Audio & Sound", badge: "badge-rose" },
    { id: "all", label: "All Hashes", badge: "badge-muted" },
    { id: "ped", label: "Peds", badge: "badge-green" },
    { id: "vehicle", label: "Vehicles", badge: "badge-sky" },
    { id: "weapon", label: "Weapons", badge: "badge-amber" },
    { id: "prop", label: "Props & Pickups", badge: "badge-rose" },
    { id: "ui", label: "UI & HUD", badge: "badge-sky" },
    { id: "anim", label: "Anim Dicts & Clips", badge: "badge-green" },
    { id: "relgroup", label: "Relationship Groups", badge: "badge-amber" },
    { id: "speech", label: "Speech Events", badge: "badge-rose" },
    { id: "scenario", label: "Scenario Tags", badge: "badge-sky" },
    { id: "crime", label: "Crimes", badge: "badge-amber" },
    { id: "gamedata", label: "Game Data (XML)", badge: "badge-muted" },
    { id: "script", label: "Script & Engine", badge: "badge-muted" },
    { id: "other", label: "Other", badge: "badge-muted" },
  ];

  const catBadgeMap = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.badge]));

  // Build hash lookup map for live JOAAT matcher
  const hashToName = new Map();
  for (const row of allHashes) {
    hashToName.set(row[0].toUpperCase(), row[1]);
  }

  const pillsEl = document.getElementById("catPills");
  const searchEl = document.getElementById("hashSearch");
  const statsEl = document.getElementById("hashStats");
  const bodyEl = document.getElementById("hashBody");
  const pagerEl = document.getElementById("hashPager");

  // Default to Audio & Sound so users immediately see audio hashes on entry
  const params = new URLSearchParams(window.location.search);
  let activeCat = (params.get("cat") || "audio").toLowerCase();
  if (!CATEGORIES.some((c) => c.id === activeCat)) activeCat = "audio";
  let query = params.get("q") || "";
  let page = 1;
  let filtered = [];

  if (query) searchEl.value = query;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Exact Jenkins One-At-A-Time (32-bit, ASCII lowercased) matching audacity6_types::joaat
  function joaat32(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c >= 65 && c <= 90) c += 32; // to_ascii_lowercase
      hash = (hash + (c & 0xff)) >>> 0;
      hash = (hash + ((hash << 10) >>> 0)) >>> 0;
      hash = (hash ^ (hash >>> 6)) >>> 0;
    }
    hash = (hash + ((hash << 3) >>> 0)) >>> 0;
    hash = (hash ^ (hash >>> 11)) >>> 0;
    hash = (hash + ((hash << 15) >>> 0)) >>> 0;
    return hash >>> 0;
  }

  function wireJoaatCalculator() {
    const input = document.getElementById("joaatInput");
    const hexEl = document.getElementById("joaatHex");
    const u32El = document.getElementById("joaatU32");
    const i32El = document.getElementById("joaatI32");
    const copyHex = document.getElementById("joaatCopyHex");
    const copyRust = document.getElementById("joaatCopyRust");
    const matchBadge = document.getElementById("joaatMatchBadge");

    const update = () => {
      const val = input.value;
      const h = joaat32(val);
      const hex = "0x" + h.toString(16).toUpperCase().padStart(8, "0");
      const signed = h | 0;
      hexEl.textContent = hex;
      u32El.textContent = String(h);
      i32El.textContent = String(signed);
      copyHex.setAttribute("data-copy-text", hex);
      copyRust.setAttribute("data-copy-text", `joaat("${val.replace(/"/g, '\\"')}")`);

      if (!val) {
        matchBadge.className = "badge badge-muted";
        matchBadge.textContent = "Type a string to hash";
      } else if (hashToName.has(hex)) {
        matchBadge.className = "badge badge-green";
        matchBadge.textContent = `Match in dictionary: ${hashToName.get(hex)}`;
      } else {
        matchBadge.className = "badge badge-amber";
        matchBadge.textContent = "Not in dictionary";
      }
    };

    input.addEventListener("input", update);
    input.value = "Phone_SoundSet_Default";
    update();
  }

  function renderPills() {
    pillsEl.innerHTML = CATEGORIES.map((c) => {
      const count = c.id === "all" ? allHashes.length : (stats[c.id] || 0);
      const active = c.id === activeCat ? " active" : "";
      return `<button class="pill-btn${active}" data-cat="${c.id}"><span>${c.label}</span><span class="pill-count">${count.toLocaleString()}</span></button>`;
    }).join("");
  }

  function applyFilters() {
    const q = query.trim().toLowerCase();
    filtered = allHashes.filter((row) => {
      if (activeCat !== "all" && row[2] !== activeCat) return false;
      if (!q) return true;
      return row[0].toLowerCase().includes(q) || row[1].toLowerCase().includes(q);
    });
    page = 1;
    renderTable();
  }

  function renderTable() {
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (page > totalPages) page = totalPages;

    statsEl.textContent = `${total.toLocaleString()} / ${allHashes.length.toLocaleString()} entries`;

    if (total === 0) {
      bodyEl.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px;color:var(--text-muted)">No hashes matched your filter. Try switching to "All Hashes" or broadening your query.</td></tr>`;
      pagerEl.innerHTML = "";
      return;
    }

    const start = (page - 1) * PAGE_SIZE;
    const slice = filtered.slice(start, start + PAGE_SIZE);

    bodyEl.innerHTML = slice
      .map(([hash, name, cat]) => {
        const badgeClass = catBadgeMap[cat] || "badge-muted";
        const rustExpr = `joaat("${name.replace(/"/g, '\\"')}")`;
        return `
          <tr>
            <td><code>${esc(hash)}</code></td>
            <td style="font-family:var(--font-mono);color:var(--text-primary);word-break:break-word">${esc(name)}</td>
            <td><span class="badge ${badgeClass}">${esc(cat)}</span></td>
            <td>
              <div style="display:flex;gap:6px">
                <button class="copy-btn" data-copy-text="${esc(hash)}">Hex</button>
                <button class="copy-btn" data-copy-text="${esc(name)}">Name</button>
                <button class="copy-btn" data-copy-text="${esc(rustExpr)}">Rust</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    pagerEl.innerHTML = `
      <span>Showing ${(start + 1).toLocaleString()}–${Math.min(start + PAGE_SIZE, total).toLocaleString()} of ${total.toLocaleString()}</span>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-secondary btn-sm" id="hPrev" ${page <= 1 ? "disabled" : ""}>Previous</button>
        <span style="font-family:var(--font-mono)">Page ${page} / ${totalPages}</span>
        <button class="btn btn-secondary btn-sm" id="hNext" ${page >= totalPages ? "disabled" : ""}>Next</button>
      </div>
    `;

    const prev = document.getElementById("hPrev");
    const next = document.getElementById("hNext");
    if (prev) prev.addEventListener("click", () => { if (page > 1) { page--; renderTable(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
    if (next) next.addEventListener("click", () => { if (page < totalPages) { page++; renderTable(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
  }

  pillsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    renderPills();
    applyFilters();
  });

  let debounceTimer = null;
  searchEl.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      query = searchEl.value;
      applyFilters();
    }, 120);
  });

  wireJoaatCalculator();
  renderPills();
  applyFilters();
})();
