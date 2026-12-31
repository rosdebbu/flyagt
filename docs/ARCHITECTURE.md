# flyagt Architecture

`flyagt` is organized into 6 clean layers separating offline geospatial data generation, real-time WebGL2 rendering, custom GLSL shading, living simulations, Sculta 3D hero landmarks, and the editorial HUD.

## 1. Open-Data Geospatial Pipeline (`pipeline/`)
- Pulls **Overture Maps** (buildings, roads, water, places), **Google Open Buildings 2.5D** (building heights), **Copernicus Sentinel-2** (ground & roof colors), and **Meta / WRI** (canopy height map).
- Packs each `5 × 5 km` tile into compressed 8-bit grayscale 4096 px PNG binary tables (`data/t{x}_{y}.png`).
- Includes Windows compatibility fixes for PyArrow S3 WinHTTP (`fetch.py`), GDAL `/vsicurl/` TLS bridge (`common.py`), and Sentinel-2 BOA baseline offset detection (`satellite.py`).

## 2. Core 3D Engine & Streaming (`js/`)
- `engine.js` manages Three.js WebGL2, 3-cascade directional shadows, tile streaming via `worker.js`, and the post-processing chain.
- `govern.js` dynamically scales rendering resolution when frame times spike (`650 ms` sampling window for fast tablet recovery).

## 3. Custom GLSL Shaders (`js/shade/` & `js/lmshade.js`)
- **Water (`water.js`):** Animated wave slopes, planar reflections (High mode), dual-layer procedural caustics, and shoreline foam.
- **Landmarks (`lmshade.js`):** Ground-contact AO (`0–3.2 m`), close-range micro-normals, noise-driven roughness variation, and grazing sky-Fresnel rim.
- **Roads (`road.js`):** Procedural asphalt roughness map (`0.52–0.86`), rain wetness, lane paint, and micro-normal grain.
- **Foliage (`tree.js`):** Instanced multi-LOD trees with backlit subsurface scattering (SSS) and canopy Fresnel rim.

## 4. Sculta 3D Landmarks (`assets/sculta/` → `data/models/*.glb`)
- 9 flagship Agartala monuments authored in `Sculta-Pipe` (`.sculta`), validated watertight (`WT=ok NM=0 B=0`), and loaded in **1 draw call per landmark** via the zero-dependency native-shader loader `js/extras/agartala/glb.js`.
- Corresponding building footprints are cleared in `js/extras/agartala/ground.js`.
- Offline repeat loads are accelerated by the Service Worker (`sw.js`, cache `flyagt-v2`).

## 5. Living Simulations (`js/traffic/`, `js/mod/`, `js/bird/`)
- Left-hand drive traffic AI with local Agartala auto/e-rickshaw palette, pedestrians, birds, MBB Airport approach airliners, Haora River boats (`data/river.json`), live **Open-Meteo** weather sync (`weather.js`), and the flying **Agartala Auto (`TR 01 AG`)**.

## 6. Atlas Editorial HUD (`index.html`, `style.css`, `js/ui.js`)
- Landmark Flight Strip, `Inter` + `Noto Sans Bengali` typography, live weather badge, compass heading + `ALT / km/h / FPS` telemetry pill, **Smooth / Balanced / High** presets (`G`), **Street** (`V`), **Orbit** (`O`), and **Reset** (`Shift+R`).
