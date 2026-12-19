# Hero Kai: Love & Earth Studio (v2.8)

**Code kindness across Penang** — a 60-step bilingual (**EN / 繁體中文**) Python eco-adventure and browser game studio across 15 hand-painted Penang landmarks.

## Live Links

- **Landing Page:** https://avescheong.github.io/Hero_Kai_Love_Earth_Studio/
- **Playable Code Studio:** https://avescheong.github.io/Hero_Kai_Love_Earth_Studio/studio.html
- **avescheong Ecosystem Hub:** https://avescheong.github.io/GitHub_Aves_Cheong/

## Highlights (v2.8)

- **15 Seamless 21:9 Penang Landmarks:** Journey 4 days per landmark from **Penang 1st Bridge** to **Esplanade & Padang Kota Lama**, each with a custom eco-event and passive bonus.
- **60-Step Python Curriculum (Phases 1–12):** Start from an empty canvas and unlock biomes, weather particles, plant-based veggie bao gear, eco-cleanse combat & parries, companion tag-ins, 3-card drafts, and Day 60 boss purification.
- **16-FPS Sakuga Companions:** Built with **String** (`#D89B4C`) and **Baby Mantis** (`#2ECC71`) (Zero Ember guardrail, 100% plant-based economy).
- **Bilingual EN / 繁體中文 & Kindness Passport:** Live language toggle across all 15 Penang Landmark Choice Cards, 15-stamp Kindness Passport tracking, **Playtest Theater** mode, and 1-click standalone offline HTML export.
- **Zero-Build Static Stack:** Vanilla HTML5, Canvas 2D, modular CSS/JS (`window.CapyStudio`), and pre-configured for both GitHub Pages (`.github/workflows/deploy-pages.yml`) and Netlify (`netlify.toml`).

## Repository Structure

```text
├── index.html                  # Landing page (15-landmark explorer, spell preview, bilingual EN/ZH)
├── studio.html                 # Interactive 60-step Python Code Studio & Playtest Theater
├── css/
│   ├── landing.css             # Landing page styles
│   ├── theme.css               # Studio shell & topbar tokens
│   ├── stage.css               # 8-layer stage & modal styles
│   └── dock.css                # Code dock & command chips
├── js/
│   ├── landing.js              # Landing page interactive logic & 16-fps canvas preview
│   ├── config/                 # Asset manifest (69 WebP assets) & 15 Penang landmark catalog
│   ├── engine/                 # State, Python parser, 8-layer Z renderer, 16-fps sakuga, SFX
│   ├── modules/phases/         # 4 modular phase packs (60 curriculum steps + Phase 13 plugin hook)
│   └── ui/                     # Mission sidebar, dock chips, 3-card draft modal, HTML/Passport export
├── assets/
│   ├── biomes/                 # 21 WebP backdrops (including 15 seamless 21:9 Penang landmarks)
│   └── sprites/                # 48 WebP 4x4 16-fps sprite & VFX sheets
├── scripts/verify_studio.js    # Automated 5-gate verification suite
├── netlify.toml                # Production cache & security headers
└── .github/workflows/deploy-pages.yml
```

## Quickstart & Verification

Run locally with any static file server (no build step or external CDN required):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` (landing page) or `http://localhost:8000/studio.html` (Code Studio).

Run the automated verification suite (syntax checks, 69/69 assets on disk, 60/60 curriculum steps, Mastery Passport & standalone HTML export, and Phase 13 extensibility):

```bash
node scripts/verify_studio.js
```
