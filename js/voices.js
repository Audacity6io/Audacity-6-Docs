/* Interactive Explorer for 160,889 Voice Names & 159 Speech Context Lines */
(function () {
  const PAGE_SIZE = 100;
  const allVoices = Array.isArray(window.VOICES_DATA) ? window.VOICES_DATA : [];
  const allSpeech = Array.isArray(window.SPEECH_CANDIDATES) ? window.SPEECH_CANDIDATES : [];
  const stats = window.VOICES_STATS || {};

  const CATEGORIES = [
    { id: "ped", label: "Ped Voices", badge: "badge-rose" },
    { id: "police", label: "Police & Dispatch", badge: "badge-sky" },
    { id: "char", label: "Characters & AI", badge: "badge-green" },
    { id: "sfx", label: "Audio / SFX / Reverb", badge: "badge-amber" },
    { id: "all", label: "All Voices", badge: "badge-muted" },
    { id: "other", label: "Other Strings", badge: "badge-muted" },
  ];

  const catBadgeMap = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.badge]));

  const pillsEl = document.getElementById("voicePills");
  const searchEl = document.getElementById("voiceSearch");
  const statsEl = document.getElementById("voiceStats");
  const bodyEl = document.getElementById("voiceBody");
  const pagerEl = document.getElementById("voicePager");

  const speechSearchEl = document.getElementById("speechSearch");
  const speechStatsEl = document.getElementById("speechStats");
  const speechBodyEl = document.getElementById("speechBody");

  const params = new URLSearchParams(window.location.search);
  let activeCat = (params.get("cat") || "ped").toLowerCase();
  if (!CATEGORIES.some((c) => c.id === activeCat)) activeCat = "ped";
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

  function joaatHex(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c >= 65 && c <= 90) c += 32;
      hash = (hash + (c & 0xff)) >>> 0;
      hash = (hash + ((hash << 10) >>> 0)) >>> 0;
      hash = (hash ^ (hash >>> 6)) >>> 0;
    }
    hash = (hash + ((hash << 3) >>> 0)) >>> 0;
    hash = (hash ^ (hash >>> 11)) >>> 0;
    hash = (hash + ((hash << 15) >>> 0)) >>> 0;
    return "0x" + (hash >>> 0).toString(16).toUpperCase().padStart(8, "0");
  }

  function renderPills() {
    pillsEl.innerHTML = CATEGORIES.map((c) => {
      const count = c.id === "all" ? allVoices.length : (stats[c.id] || 0);
      const active = c.id === activeCat ? " active" : "";
      return `<button class="pill-btn${active}" data-cat="${c.id}"><span>${c.label}</span><span class="pill-count">${count.toLocaleString()}</span></button>`;
    }).join("");
  }

  function applyVoiceFilters() {
    const q = query.trim().toLowerCase();
    filtered = allVoices.filter((row) => {
      if (activeCat !== "all" && row[1] !== activeCat) return false;
      if (!q) return true;
      return row[0].toLowerCase().includes(q);
    });
    page = 1;
    renderVoices();
  }

  function renderVoices() {
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (page > totalPages) page = totalPages;

    statsEl.textContent = `${total.toLocaleString()} / ${allVoices.length.toLocaleString()} voices`;

    if (total === 0) {
      bodyEl.innerHTML = `<tr><td colspan="4" style="text-align:center;padding:24px;color:var(--text-muted)">No voice names matched your query. Try switching to "All Voices".</td></tr>`;
      pagerEl.innerHTML = "";
      return;
    }

    const start = (page - 1) * PAGE_SIZE;
    const slice = filtered.slice(start, start + PAGE_SIZE);

    bodyEl.innerHTML = slice
      .map(([name, cat]) => {
        const hex = joaatHex(name);
        const badgeClass = catBadgeMap[cat] || "badge-muted";
        const rustSnippet = `natives::audio::set_ambient_voice_name(ped, "${name}");`;
        return `
          <tr>
            <td style="font-family:var(--font-mono);color:var(--text-primary);word-break:break-word">${esc(name)}</td>
            <td><code>${hex}</code></td>
            <td><span class="badge ${badgeClass}">${esc(cat)}</span></td>
            <td>
              <div style="display:flex;gap:6px">
                <button class="copy-btn" data-copy-text="${esc(name)}">Name</button>
                <button class="copy-btn" data-copy-text="${hex}">Hex</button>
                <button class="copy-btn" data-copy-text="${esc(rustSnippet)}">Rust</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    pagerEl.innerHTML = `
      <span>Showing ${(start + 1).toLocaleString()}–${Math.min(start + PAGE_SIZE, total).toLocaleString()} of ${total.toLocaleString()}</span>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn btn-secondary btn-sm" id="vPrev" ${page <= 1 ? "disabled" : ""}>Previous</button>
        <span style="font-family:var(--font-mono)">Page ${page} / ${totalPages}</span>
        <button class="btn btn-secondary btn-sm" id="vNext" ${page >= totalPages ? "disabled" : ""}>Next</button>
      </div>
    `;

    const prev = document.getElementById("vPrev");
    const next = document.getElementById("vNext");
    if (prev) prev.addEventListener("click", () => { if (page > 1) { page--; renderVoices(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
    if (next) next.addEventListener("click", () => { if (page < totalPages) { page++; renderVoices(); window.scrollTo({ top: 0, behavior: "smooth" }); } });
  }

  function renderSpeech(filterStr) {
    const q = (filterStr || "").trim().toLowerCase();
    const list = q ? allSpeech.filter((s) => s.toLowerCase().includes(q)) : allSpeech;
    speechStatsEl.textContent = `${list.length.toLocaleString()} / ${allSpeech.length.toLocaleString()} speech lines`;
    if (list.length === 0) {
      speechBodyEl.innerHTML = `<tr><td colspan="3" style="text-align:center;padding:24px;color:var(--text-muted)">No speech lines matched "${esc(filterStr)}".</td></tr>`;
      return;
    }
    speechBodyEl.innerHTML = list
      .map((name) => {
        const hex = joaatHex(name);
        const rustCall = `natives::audio::play_ped_ambient_speech_native(ped, "${name}", "SPEECH_PARAMS_FORCE_NORMAL", 0);`;
        return `
          <tr>
            <td style="font-family:var(--font-mono);color:var(--text-primary)">${esc(name)}</td>
            <td><code>${hex}</code></td>
            <td>
              <div style="display:flex;gap:6px">
                <button class="copy-btn" data-copy-text="${esc(name)}">Name</button>
                <button class="copy-btn" data-copy-text="${hex}">Hex</button>
                <button class="copy-btn" data-copy-text="${esc(rustCall)}">Rust</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  pillsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-btn");
    if (!btn) return;
    activeCat = btn.dataset.cat;
    renderPills();
    applyVoiceFilters();
  });

  let debounceTimer = null;
  searchEl.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      query = searchEl.value;
      applyVoiceFilters();
    }, 120);
  });

  speechSearchEl.addEventListener("input", () => {
    renderSpeech(speechSearchEl.value);
  });

  renderPills();
  applyVoiceFilters();
  renderSpeech("");
})();
