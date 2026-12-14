/* Interactive Explorer for all 6,829 translated GTA VI natives */
(function () {
  const PAGE_SIZE = 50;
  const allNatives = Array.isArray(window.AUDACITY6_NATIVES) ? window.AUDACITY6_NATIVES : [];

  const nsListEl = document.getElementById("nsList");
  const resultsEl = document.getElementById("nativeResults");
  const pagerEl = document.getElementById("nativePager");
  const statsEl = document.getElementById("nativeStats");
  const searchEl = document.getElementById("nativeSearch");
  const confEl = document.getElementById("confFilter");
  const langEl = document.getElementById("langFilter");

  const params = new URLSearchParams(window.location.search);
  let selectedNs = (params.get("ns") || "ALL").toUpperCase();
  let query = params.get("q") || "";
  let conf = "all";
  let langMode = "all";
  let page = 1;
  let filtered = [];

  if (query) searchEl.value = query;

  // Build namespace counts
  const nsCounts = new Map();
  for (const n of allNatives) {
    nsCounts.set(n.ns, (nsCounts.get(n.ns) || 0) + 1);
  }
  const sortedNs = Array.from(nsCounts.entries()).sort((a, b) => {
    if (a[0] === "_UNNAMED") return 1;
    if (b[0] === "_UNNAMED") return -1;
    return a[0].localeCompare(b[0]);
  });

  if (selectedNs !== "ALL" && !nsCounts.has(selectedNs)) {
    selectedNs = "ALL";
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderNamespaces() {
    let html = `<button class="ns-btn${selectedNs === "ALL" ? " active" : ""}" data-ns="ALL"><span>ALL</span><span>${allNatives.length.toLocaleString()}</span></button>`;
    for (const [ns, count] of sortedNs) {
      const active = selectedNs === ns ? " active" : "";
      html += `<button class="ns-btn${active}" data-ns="${esc(ns)}"><span>${esc(ns)}</span><span>${count.toLocaleString()}</span></button>`;
    }
    nsListEl.innerHTML = html;
  }

  function formatRustSig(n) {
    const args = (n.args || []).map((a) => `${a[0]}: ${a[1]}`).join(", ");
    const ret = n.ret && n.ret !== "()" ? ` -> ${n.ret}` : "";
    return `natives::${n.mod}::${n.rust}(${args})${ret}`;
  }

  function formatLuaSig(n) {
    const args = (n.args || []).map((a) => a[0]).join(", ");
    return `audacity6_sdk::lua::${n.lua}(${args})`;
  }

  function formatCppSig(n) {
    const args = (n.args || []).map((a) => `${a[2]} ${a[0]}`).join(", ");
    return `${n.cpp_ret || "void"} ${n.ns}::${n.name}(${args}); // ${n.id}`;
  }

  function buildSigText(n) {
    if (langMode === "rust") return formatRustSig(n);
    if (langMode === "lua") return formatLuaSig(n);
    if (langMode === "cpp") return formatCppSig(n);
    return `// Rust\n${formatRustSig(n)}\n// Lua Alias\n${formatLuaSig(n)}\n// C++\n${formatCppSig(n)}`;
  }

  function confBadgeClass(c) {
    if (c === "verified") return "badge-verified";
    if (c === "corroborated") return "badge-corroborated";
    if (c === "guide") return "badge-guide";
    return "badge-unnamed";
  }

  function applyFilters() {
    const q = query.trim().toLowerCase();
    filtered = allNatives.filter((n) => {
      if (selectedNs !== "ALL" && n.ns !== selectedNs) return false;
      if (conf !== "all" && n.conf !== conf) return false;
      if (!q) return true;
      return (
        n.name.toLowerCase().includes(q) ||
        n.rust.toLowerCase().includes(q) ||
        n.lua.toLowerCase().includes(q) ||
        n.id.toLowerCase().includes(q) ||
        n.ns.toLowerCase().includes(q)
      );
    });
    page = 1;
    renderResults();
  }

  function renderResults() {
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (page > totalPages) page = totalPages;

    statsEl.textContent = `${total.toLocaleString()} / ${allNatives.length.toLocaleString()} natives`;

    if (total === 0) {
      resultsEl.innerHTML = `<div class="callout"><div class="callout-title">No Matching Natives</div><p>Try clearing the search query, switching namespaces, or selecting All Confidence Tiers.</p></div>`;
      pagerEl.innerHTML = "";
      return;
    }

    const start = (page - 1) * PAGE_SIZE;
    const slice = filtered.slice(start, start + PAGE_SIZE);

    resultsEl.innerHTML = slice
      .map((n) => {
        const rustCall = formatRustSig(n);
        const luaCall = formatLuaSig(n);
        const sig = buildSigText(n);
        return `
          <article class="native-card">
            <div class="native-head">
              <span class="native-ns">${esc(n.ns)}</span>
              <span class="native-name">${esc(n.name)}</span>
              <span class="badge ${confBadgeClass(n.conf)}">${esc(n.conf)}</span>
              <span class="native-id">${esc(n.id)}</span>
            </div>
            <div class="native-sig">${esc(sig)}</div>
            <div class="native-actions">
              <button class="copy-btn" data-copy-text="${esc(rustCall)}">Copy Rust</button>
              <button class="copy-btn" data-copy-text="${esc(luaCall)}">Copy Lua</button>
              <button class="copy-btn" data-copy-text="${esc(n.id)}">Copy ID</button>
            </div>
          </article>
        `;
      })
      .join("");

    pagerEl.innerHTML = `
      <span>Showing ${(start + 1).toLocaleString()}–${Math.min(start + PAGE_SIZE, total).toLocaleString()} of ${total.toLocaleString()}</span>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-secondary btn-sm" id="prevPage" ${page <= 1 ? "disabled" : ""}>Previous</button>
        <span style="font-family:var(--font-mono)">Page ${page} / ${totalPages}</span>
        <button class="btn btn-secondary btn-sm" id="nextPage" ${page >= totalPages ? "disabled" : ""}>Next</button>
      </div>
    `;

    const prev = document.getElementById("prevPage");
    const next = document.getElementById("nextPage");
    if (prev) prev.addEventListener("click", () => { if (page > 1) { page--; renderResults(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
    if (next) next.addEventListener("click", () => { if (page < totalPages) { page++; renderResults(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
  }

  nsListEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".ns-btn");
    if (!btn) return;
    selectedNs = btn.dataset.ns;
    renderNamespaces();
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

  confEl.addEventListener("change", () => {
    conf = confEl.value;
    applyFilters();
  });

  langEl.addEventListener("change", () => {
    langMode = langEl.value;
    renderResults();
  });

  renderNamespaces();
  applyFilters();
})();
