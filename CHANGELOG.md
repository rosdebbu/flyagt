# Changelog

All notable changes to **flyagt** (Fly Around Agartala in 3D) are documented in this file.

## [2026-12-31] — Year-End Polish & Smoothness Release
- **10 Sculta 3D Landmarks Total:** Added **Ujjayanta Palace Royal Gate**, **Heritage Park Entrance Gate**, **Rabindra Satabarshiki Bhavan**, **Astabal Stadium**, **Haora River Bridge**, and **MBB Airport Terminal**.
- **Live Mini-Map Radar:** Added zero-blur corner radar with the real **Haora River** curve, North marker, landmark dots, and live heading arrow.
- **Offline PWA & Deploy Configs:** Added Service Worker (`sw.js`, `flyagt-v2`), `manifest.webmanifest`, `vercel.json`, and `netlify.toml`.
- **Docs & CI:** Added `docs/ARCHITECTURE.md`, `CONTROLS.md`, `DATA_SOURCES.md`, `DEPLOYMENT.md`, `PERFORMANCE.md`, `ROADMAP.md`, `FAQ.md`, `CITATION.cff`, `tools/check-links.mjs`, and GitHub Actions workflows.
- **Showcase README & Architecture Docs:** Redesigned `README.md` with hero render, badges, landmark gallery, and added `docs/ARCHITECTURE.md`.
- **GitHub Actions CI & Templates:** Added `.github/workflows/verify.yml`, bug report and landmark request issue templates, `.editorconfig`, and `tools/build-sculta.ps1`.
- **Reset Camera Shortcut:** Added **`Shift+R`** to smoothly return to Ujjayanta Palace.
- **3-Tier Quality Presets:** Upgraded the quality button to cycle **Smooth / Balanced / High** (`G` hotkey).
- **Landmark Orbit Mode:** Added **Orbit** button (`O` hotkey) for smooth showcase rotations around any Agartala landmark.
- **Street View Hotkey:** Added **`V`** shortcut for instant street-level close-up framing.
- **Live Compass Telemetry:** Added cardinal heading (`N / NE / E / SE / S / SW / W / NW`) alongside `ALT`, `km/h`, and `FPS`.
- **Governor Tuning:** Shortened frame-window sampling (`650 ms`) and settle pause (`450 ms`) for faster tablet FPS recovery.
- **PWA & Share Metadata:** Added `manifest.webmanifest`, `theme-color`, Open Graph, and Twitter share meta tags.
- **Tooling:** Added `tools/verify-js.mjs` (`npm run verify`) and tracked `package-lock.json`.
- **Passing Places:** Added MBB Airport Approach, Agartala Railway Station, and Ujjayanta Twin Lakes flight callouts.

## [2026-12-26] — PBR Realism, Sculta Landmarks & Live Weather
- Added dual-layer animated water caustics and shoreline foam (`js/shade/water.js`).
- Added ground-contact AO (`0–3.2 m`), micro-normals, noise-driven roughness variation, and grazing Fresnel rim (`js/lmshade.js`).
- Added procedural asphalt roughness map and grain (`js/shade/road.js`).
- Boosted backlit tree canopy subsurface scattering and sky-Fresnel rim (`js/shade/tree.js`).
- Modeled all 4 flagship Agartala landmarks in **Sculta** (`.glb`): Ujjayanta Palace, Jagannath Bari, Kunjaban Palace, and New Capital Complex.
- Added zero-dependency native-shader GLB loader (`js/extras/agartala/glb.js`).
- Added Haora River course (`data/river.json`) and animated river boat simulation.
- Integrated live **Open-Meteo** weather sync, Agartala Flying Auto (`TR 01 AG`), and Atlas Editorial HUD.
- Fixed Windows PyArrow S3, GDAL `/vsicurl/` TLS bridge, and Sentinel-2 BOA offset bugs in the geospatial pipeline.
