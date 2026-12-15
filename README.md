<p align="center">
  <img src="assets/logo.png" alt="Audacity6 Logo" width="128">
</p>

<h1 align="center">Audacity6 Documentation</h1>

<p align="center">
  Official developer documentation for GTA VI Rust scripting (<code>.asi</code> plugins &amp; <code>a6modloader</code> packages), OneSync multiplayer servers, 6,829 translated natives, 133,839 JOAAT hashes, and 160,889 voice identifiers.
</p>

<p align="center">
  <a href="https://audacity6io.github.io/Audacity-6-Docs/"><img src="https://img.shields.io/badge/Docs-Live%20Site-C66381?style=flat-square" alt="Live Docs"></a>
  <a href="https://audacity6io.github.io/Audacity-6-Docs/llms.txt"><img src="https://img.shields.io/badge/AI%20Agents-llms.txt-38BDF8?style=flat-square" alt="llms.txt"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-34D399?style=flat-square" alt="MIT License"></a>
  <a href="https://discord.gg/USJFxrpCM4"><img src="https://img.shields.io/badge/Discord-Join%20Community-5865F2?style=flat-square" alt="Discord"></a>
</p>

---

## Live Documentation Pages

| Section | Live URL | Contents |
|---|---|---|
| **Overview & Quickstart** | [audacity6io.github.io/Audacity-6-Docs](https://audacity6io.github.io/Audacity-6-Docs/) | 30-second Rust setup (`new_script.ps1`, `build_script.ps1`), `Insert` hot-reload, `plugin!` vs `mod_entry!` |
| **Rust SDK & Mod Loader** | [sdk.html](https://audacity6io.github.io/Audacity-6-Docs/sdk.html) | `Player`, `World`, `Ui`, `Key`, `Audio`, `Nui`, `ModApi`, `ModLog`, and native invocation |
| **Native Reference** | [natives.html](https://audacity6io.github.io/Audacity-6-Docs/natives.html) | Searchable database of **6,829** translated GTA VI natives across **55** namespaces (Rust, Lua, C++) |
| **Audio & Hash Dictionary** | [hashes.html](https://audacity6io.github.io/Audacity-6-Docs/hashes.html) | **133,839** resolved JOAAT-32 hashes (Audio, Ped, Vehicle, Weapon, Prop, UI) + live JOAAT-32 calculator |
| **Voices & Speech** | [voices.html](https://audacity6io.github.io/Audacity-6-Docs/voices.html) | **160,889** extracted voice identifiers (`voice_names.txt`) + **159** speech lines (`speech_candidates.txt`) |
| **Police Animations** | [animations.html](https://audacity6io.github.io/Audacity-6-Docs/animations.html) | **135** curated police clip dictionaries from `anim.rpf` (`A6-VCPD` `3b52ad3`) + local `anim_index.py` guide |
| **Crates, Offsets & ABI** | [architecture.html](https://audacity6io.github.io/Audacity-6-Docs/architecture.html) | Workspace crates, verified `XBOX_SERIES_1_0_2_1` RVAs, and all **22** `AudacityHook.dll` C-ABI exports |
| **Multiplayer & Server** | [multiplayer.html](https://audacity6io.github.io/Audacity-6-Docs/multiplayer.html) | OneSync `ServerWorld`, `SpatialGrid`, Routing Buckets, CFX events/StateBags, UDP/BLAKE3/Opus voice |
| **CLI, Tools & Env Vars** | [tools.html](https://audacity6io.github.io/Audacity-6-Docs/tools.html) | `audacity6.exe` CLI subcommands, PowerShell scripts, native codegen, `AUDACITY6_*` flags |
| **For AI Agents** | [ai-agents.html](https://audacity6io.github.io/Audacity-6-Docs/ai-agents.html) | One-click agent prompts, `llms.txt` / `llms-full.txt`, and machine-readable data endpoints |

---

## Using with AI Coding Agents (`llms.txt`)

Point Cursor, Claude Code, Antigravity, Windsurf, Codex, or ChatGPT directly at the machine-readable endpoints:

- **Index & sitemap:** `https://audacity6io.github.io/Audacity-6-Docs/llms.txt`
- **Full single-file SDK reference:** `https://audacity6io.github.io/Audacity-6-Docs/llms-full.txt`
- **Raw data bundles:** `data/natives-data.js` (6,829 natives), `data/hashes-data.js` (133,839 hashes), `data/voices-data.js` (160,889 voices + 159 speech lines)

---

## Local Preview

This site is pure static HTML/CSS/JS with zero build steps and works both offline via `file://` and over HTTP:

```bash
# Option 1: Open directly in your browser
start index.html

# Option 2: Serve locally with Python
python -m http.server 8765
```

---

## Official Ecosystem & Credits

If you publish a mod, server, video, or AI-assisted script built with Audacity6, please always credit **Audacity6** and link the official projects below:

- **Audacity6 Launcher:** https://github.com/Audacity6L/Audacity-6-Launcher-Built
- **Audacity6 Modloader & Mod API:** https://github.com/Audacity6L/Audacity-6-Modloader
- **Audacity6 Discord Community:** https://discord.gg/USJFxrpCM4

---

## License

Licensed under the [MIT License](LICENSE).
