# Contributing to Audacity6 Documentation

Thank you for helping improve the Audacity6 documentation for GTA VI Rust modding.

## Guidelines

1. **US English**: Keep all documentation, comments, and UI strings in consistent US English.
2. **Zero Build Step**: The site must remain pure static HTML/CSS/JS so it works both on GitHub Pages and offline via `file://` without requiring `npm` or bundlers.
3. **Verify Code & Signatures**: Only document verified APIs, build offsets, and native signatures from the Audacity6 crates (`audacity6-sdk`, `audacity6-offsets`, `audacity6-natives`, `audacity6-runtime`, `audacity6-net`, `audacity6-modapi`).
4. **Keep `llms.txt` & `llms-full.txt` in Sync**: When adding a new page or changing SDK APIs, update `llms.txt`, `llms-full.txt`, and rebuild `data/llms-bundle.js`.
5. **Validate JavaScript**: Before opening a pull request, verify all scripts pass syntax checks:
   ```bash
   node --check js/app.js
   node --check js/natives.js
   node --check js/hashes.js
   node --check js/voices.js
   node --check js/ai-agents.js
   ```

## Submitting New Natives, Hashes, or Voices

Open an issue using the **Native / Hash / Voice Submission** template or open a PR updating the relevant documentation page or data bundle.
