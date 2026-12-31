# Fly Around Agartala · 3D Live City Simulation (`AGENTS.md`)

> Real 3D interactive flight & living city simulation of **Agartala, Tripura, India** (`23.8315° N, 91.2868° E`, UTM 46N, `Asia/Kolkata`, left-hand drive).

## Architecture & Separation of Concerns

- `pipeline/` — Offline Python 3.12 geospatial pipeline pulling real open data (**Overture Maps**, **Google Open Buildings 2.5D**, **Sentinel-2**, **Meta/WRI canopy**) and packing 10 × 10 km Agartala tiles into 8-bit grayscale PNG binary tables under `data/`.
- `js/` — Pure imperative **Three.js + Web Worker + 16 custom GLSL shaders (`js/shade/`)** engine. Handles 5 km tile streaming (`sector.js`, `worker.js`), instanced massing (`massing.js`), procedural 3D solid modeling (`build.js`), traffic & pedestrian AI (`js/traffic/`), weather/rain/lightning & live Open-Meteo sync (`js/mod/weather.js`), and the flying Agartala auto (`js/bird/`).
- `js/city.js` & `js/extras/agartala/` — Agartala city configuration (`আগরতলা`, `Asia/Kolkata`, `drive: 'left'`, MBB Airport runway, parks, lakes, guided tour) and hand-crafted 3D hero landmarks (`page.js` + `ground.js`).
- `index.html` & `style.css` — **Atlas Editorial HUD** overlay: glassmorphic horizontal Landmark Flight Strip, frosted dock & search bar, live Agartala weather badge, `Inter` + `Noto Sans Bengali` typography.

## Commands

- `npm start` — Serve the simulation locally on `http://localhost:8000` (and LAN `0.0.0.0:8000`)
- `npm run verify` — Run fast syntax checks across all core `flyagt` JS/MJS modules (`tools/verify-js.mjs`)
- `npm run build` — Bundle static production site into `dist/`
- `npm run check` — Headless Chromium desktop + mobile visual & error check
- `.\.venv\Scripts\python.exe pipeline\lookup.py "<name>"` — Look up exact UTM-relative `[east, north]` coordinates in Agartala
- `sculta eval --strict --scene --out data/models/<name>.glb assets/sculta/<name>.sculta` — Export Sculta hero landmark to `.glb`

## Non-Negotiable Rules

1. **Real coordinates only:** Every landmark in `js/extras/agartala/` and `js/city.js` must use verified coordinates from `pipeline/lookup.py` or UTM projection from `origin [325500, 2636500]`.
2. **Clear plots cleanly:** Every hand-modeled landmark in `js/extras/agartala/page.js` must have a matching footprint in `js/extras/agartala/ground.js` so auto-generated buildings never collide with it.
3. **Open-data attribution:** Keep Overture Maps / OpenStreetMap (ODbL), Google Open Buildings 2.5D (CC BY 4.0), Copernicus Sentinel-2, and Meta/WRI (CC BY 4.0) credits visible.
4. **Visual verification before shipping:** Always verify the rendered 3D scene in a real browser with zero console errors and zero overlapping HUD controls.
