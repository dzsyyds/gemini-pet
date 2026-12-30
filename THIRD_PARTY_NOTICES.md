# Third-Party Notices

## Code License
- All original source code in this repository (excluding third-party artwork and vendored libraries listed below) is licensed under the **MIT License**. See [LICENSE](LICENSE).

## Gemini-chan Character Sprites & Derived Assets (`assets/sprites/gemini/`, `assets/sprites/skins/**`, `assets/mavatar/**`)
- Source: [lokicorvus/crosspet](https://github.com/lokicorvus/crosspet) (`characters/gemini/`)
- License: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) (Attribution-NonCommercial-ShareAlike 4.0 International)
- Notes: Community-created Gemini-chan character artwork (purple cat-ears, heterochromia eyes, 4-point star hairpin), plus derived skin variants (`sakura`, `cyber`, `moonlight`), compact sprites, and `.mavatar` 2.5D rig packages used strictly for non-commercial personal desktop companion display with attribution.

## Vendored Runtime Library (`ui/src/vendor/mesh-avatar.js`)
- Includes `fflate` by Arjun Barrett
- License: **MIT License** (copyright notice preserved inside the file header).

## Context Meter, Quota & LS RPC Design Inspiration
- Reference: [izomondo/antimetro](https://github.com/izomondo/antimetro)
- License: [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0)
- Notes: Context window breakdown model, Language Server RPC patterns, and legacy data migration compatibility in `hub/ls-bridge.mjs`, `hub/context-meter.mjs`, `hub/chat-notes.mjs`, and `hub/chat-search.mjs` were independently implemented with design inspiration from the Apache-2.0 licensed project above. No Antimetro branding or trademarks are used.
