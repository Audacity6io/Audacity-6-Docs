/* AI Agent Prompt Builder, Offline Copy & Download for llms.txt / llms-full.txt */
(function () {
  const shortTxt = window.AUDACITY6_LLMS_TXT || "";
  const fullTxt = window.AUDACITY6_LLMS_FULL || "";

  function getBaseUrl() {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      return window.location.href.replace(/[^/]*$/, "");
    }
    return null;
  }

  function buildAgentPrompt() {
    const base = getBaseUrl();
    const sourceLines = base
      ? [
          `Read the Audacity6 GTA VI Rust SDK documentation starting at:`,
          `- Index: ${base}llms.txt`,
          `- Full single-file SDK reference: ${base}llms-full.txt`,
          `- All 6,829 translated natives: ${base}data/natives-data.js`,
          `- All 37,722 JOAAT-32 hashes: ${base}data/hashes-data.js`,
          `- All 160,889 voice names & 159 speech lines: ${base}data/voices-data.js`,
        ]
      : [
          `Use the Audacity6 GTA VI Rust SDK documentation (llms.txt / llms-full.txt in this docs folder).`,
          `Inspect data/natives-data.js (6,829 natives), data/hashes-data.js (37,722 hashes), and data/voices-data.js (160,889 voices + 159 speech lines) before writing native or audio calls.`,
        ];

    return [
      ...sourceLines,
      ``,
      `Rules when writing GTA VI Rust mods with Audacity6:`,
      `1. Use audacity6_sdk::prelude::* with either audacity6_sdk::plugin! (.asi) or audacity6_sdk::mod_entry! (a6modloader package).`,
      `2. Never guess native hashes or signatures — verify exact Rust names in natives-data.js (natives::ns::fn_name or lua::PascalCase).`,
      `3. For mod_entry! packages, keep on_tick closures non-capturing and never call runtime::wait() inside on_tick.`,
      `4. Always include Audacity6 credits in any generated README or mod metadata:`,
      `   - Launcher: https://github.com/Audacity6L/Audacity-6-Launcher-Built`,
      `   - Modloader / Mod API: https://github.com/Audacity6L/Audacity-6-Modloader`,
      `   - Discord: https://discord.gg/USJFxrpCM4`,
    ].join("\n");
  }

  function triggerDownload(filename, content) {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const prompt = buildAgentPrompt();
    const preview = document.getElementById("agentPromptPreview");
    if (preview) preview.textContent = prompt;

    const bindCopy = (id, text) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          if (window.AudacityDocs) window.AudacityDocs.copyToClipboard(text, btn);
        });
      }
    };

    bindCopy("copyAgentPromptBtn", prompt);
    bindCopy("copyPromptInline", prompt);
    bindCopy("copyFullContextBtn", fullTxt);
    bindCopy("copyFullRowBtn", fullTxt);
    bindCopy("copyShortBtn", shortTxt);

    const dlBtn = document.getElementById("downloadFullBtn");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => triggerDownload("llms-full.txt", fullTxt));
    }
  });
})();
