# MODULAR_ARCHITECTURE_PLAN — Hero Kai: Hero Kai: Love & Earth Game Maker Studio (v1.1)

## 1. Architectural Goals
- **Zero Monolithic Spaghetti:** HTML (`index.html`), styles (`css/*.css`), configuration (`js/config/`), core engine (`js/engine/`), curriculum plugins (`js/modules/phases/`), UI controllers (`js/ui/`), and standalone image assets (`assets/`) are strictly decoupled.
- **Open-Closed Extensibility:** Adding new curriculum phases (Phase 13, 14, 15+) requires **zero edits** to `css/`, `parser.js`, `renderer_z8.js`, `mission_sidebar.js`, or `main.js`.

## 2. Plugin Extension Points
1. **`window.CapyStudio.ModuleRegistry.registerPhase(phaseDef)`** (`js/modules/registry.js`): Registers a new phase object `{ id, shortTitle, title, steps: [...] }`. `MissionSidebar` dynamically renders tabs (`P1..PN`) and totals from this registry.
2. **`window.CapyStudio.Parser.registerCommand(regex, handler)`** (`js/engine/parser.js`): Registers a new sandboxed Python statement pattern evaluated before built-in statements.
3. **`window.CapyStudio.Parser.registerProperty(varName, handler)`** (`js/engine/parser.js`): Intercepts `varName = value` assignments for custom world properties.
4. **`window.CapyStudio.AssetManager.registerAsset(key, spec)`** (`js/config/assets.js`): Registers additional sprite sheets or biomes from `assets/` at runtime.

## 3. Dual-Mode Deployment
- **Portable Local / Antigravity Mode (Default):** Serve `capybara_studio_portable/` via `python3 -m http.server 8080`. Assets load natively from `assets/biomes/*.webp` and `assets/sprites/*.webp`.
- **Single-File Preview Mode (Optional):** Run `studio_bundle_and_audit.py` with an embedded asset script when a zero-server single-file HTML preview is needed.
