# MEMORY.md - Live Execution State (Hero Kai: Love & Earth Studio)

- **Last Updated:** 2026-12-19 12:10 +08:00
- **Active Phase:** v2.8 Bilingual & Kindness Passport Release — Shipped & Verified
- **Current Blocker:** None
- **Last Gate Verdict:** pass — verify_studio.js (19/19 JS, 69/69 WebP, 60/60 steps, 12/12 passport, Phase 13 PASS); v2.8 Node regression suite PASS; web_qa_gate.py v1.4 (0 Errors, 0 Warnings, MWG: 0 on both modular & Canvas HTML); visual_qa_capture.py v1.3 (0 JS SEVERE, CLS=0, Mobile 375x812 OverflowX=0px, BrokenImgs=0, CalmRunningAnims=0).
- **Exact Resume Pointer:** Unzip `love_earth_studio_portable_v2_8_antigravity.zip` from `Hero_Kai_Love_Earth_Studio` (`14pQw2XNDeg57_FMbXibxQUauYpT4tNN2`) to deploy directly to Netlify (includes `netlify.toml`) or GitHub Pages.

## Completed Checkpoints (Do Not Redo)
- [x] Bootstrapped 3-file continuity stack in Drive: `agent.md` (Zone 1 Read-Only), `MEMORY.md`, `handover.md`.
- [x] v2.4 MWG v1.0.4 + Visual Polish + Fun-Factor; v2.5 Tough-Customer Ship Loop (8 fixes + 15 Penang Landmark Events); v2.6 Cinema Visual Polish Gate; v2.7 Surgical Deep-Audit Hardening.
- [x] v2.8 Bilingual & Kindness Passport Release:
  - Fixed `draft_modal.js` tab-switch soft-lock (`visibilitychange` now resumes `activeFlipFn` cleanly with zero listener leak).
  - Replaced legacy `silent_village`/`iron_sword`/`novice_hoodie` fallbacks in `export_builder.js` Mastery Passport with Love & Earth defaults and converted Passport cards to safe DOM `textContent`.
  - Added Bilingual **EN / 繁體中文** toggle (`#lcc-lang-btn` + Tools `#btn-lang-toggle`, persisted in `state.lang`) covering all 15 Penang Landmark Kindness Choice Cards (`Catalog.LANDMARK_EVENTS_ZH`).
  - Added **Penang 15-Landmark Kindness Passport Stamp Tracker** (`state.world.road.resolvedLandmarks`), rendered inside the Passport modal and exported in Mastery Passport JSON (`kindnessStamps`).
  - Added production `netlify.toml` with immutable cache headers for `/assets/*` and security headers.

## Dead Ends / Do-Not-Repeat
- **No zip CLI in VM:** Always use Python `zipfile.ZipFile(..., ZIP_DEFLATED, compresslevel=6)` + `testzip()`.
- **Canvas drawRoundedRect:** Never pass `r > Math.min(w/2, h/2)` without clamping.
- **Mobile CSS Grid:** Always use `minmax(0, 1fr)` + `min-width: 0; max-width: 100%`.
- **export_builder.js JSON escaping:** Escape `<` and `>` (`\u003c`, `\u003e`) in inline `<script>` JSON, not `&` (`verify_studio.js` asserts `"Portable Hero Kai: Love & Earth"`).
