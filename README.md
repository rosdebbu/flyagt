# flyagt — Fly Around Agartala (Tripura) in 3D

A live, interactive 3D flight and living city simulation of **Agartala, Tripura, India** (`23.8315° N, 91.2868° E`) running directly in the browser with Three.js, Web Workers, and custom GLSL shaders.

## Highlights

- **Real 10 × 10 km Agartala Geospatial Dataset (`data/` — 6 MB):**
  - **157,355** real building footprints (**129,299** with satellite-measured heights from Google Open Buildings 2.5D)
  - **15,887** road and railway segments (`1,291 km`, including bridges and rail links)
  - **489,446** individual trees from Meta / WRI canopy height data
  - **380** water bodies (Haora River, Ujjayanta twin lakes, ponds)
  - **0% cloud** Copernicus Sentinel-2 ground and roof imagery
- **Custom 3D Agartala Landmarks (`js/extras/agartala/` — 6 Sculta `.glb` models):**
  - **Ujjayanta Palace** (white 3-domed Mughal-European palace, colonnades, Mughal garden)
  - **Jagannath Bari** (terracotta orange-red octagonal shikhara spires)
  - **Kunjaban Palace** (Raj Bhavan) & **New Capital Complex**
  - **Haora River Bridge** (steel bowstring arch bridge spanning the boat channel)
  - **MBB Airport Terminal** (wave canopy, aerobridges, and ATC tower)
- **Living City Simulations:**
  - Left-hand drive road traffic, local green/yellow autos & blue e-rickshaws, motorbikes, pedestrians, birds, and **MBB Airport** airliner approaches
  - Custom **Agartala Flying Auto** (`TR 01 AG` / `আগরতলা · ত্রিপুরা`)
  - **Real-time Agartala weather sync** via **Open-Meteo** (click **Live** in the weather bar)
  - **Atlas Editorial HUD** with `Inter` + `Noto Sans Bengali` typography and low-latency tablet/desktop defaults

## Run Locally

Requires **Node.js 20.11+**:

```bash
git clone https://github.com/rosdebbu/flyagt.git
cd flyagt
npm start
```

Open `http://127.0.0.1:8000/` on your computer, or `http://<your-lan-ip>:8000/` on your phone/tablet on the same Wi-Fi.

### Controls
- **`F`** — Fly the Agartala auto (`Space`/`W` boost, `S` dive, `E` land, mouse to steer, `Esc` back to map)
- **Map mode** — `W A S D` move, `Q`/`E` rotate, `+`/`−` zoom
- **`V`** — Street View close-up of the active landmark
- **`O`** — Smoothly orbit the active landmark
- **`G`** — Cycle **Smooth / Balanced / High** quality presets
- **`H`** — Hide/show HUD, **`M`** — Toggle ambient sound

### Verify
```bash
npm run verify
```

## Rebuild Map Data (Optional)

Requires **Python 3.12+**:

```bash
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r pipeline/requirements.txt
.\.venv\Scripts\python.exe pipeline/build.py
```

## Architecture

| Folder | Role |
| --- | --- |
| `js/` | Core Three.js engine, Web Worker tile streaming, controls, UI |
| `js/shade/` | 16 custom GLSL shaders (sky, water, rain, facades, roads, lighting) |
| `js/traffic/`, `js/mod/`, `js/bird/` | Traffic AI, pedestrians, weather, birds, and flying auto |
| `js/extras/agartala/` | Hand-modeled 3D Agartala landmarks & cleared footprints |
| `pipeline/` | Python open-data pipeline (Overture Maps, Open Buildings 2.5D, Sentinel-2, Meta/WRI) |
| `data/` | Packed 8-bit PNG binary 3D tiles & ground textures (`~6 MB`) |
| `tools/` | LAN-enabled dev server, bundler, and shader checks |

## Licence & Credits

Code is MIT (built on the open-source `flyaroundbkk` engine). Map and satellite data require attribution:
- Buildings, roads, water & place names: **Overture Maps Foundation**, **© OpenStreetMap contributors** (ODbL)
- Building heights: **Google Open Buildings 2.5D Temporal** (CC BY 4.0)
- Ground & roof imagery: **Copernicus Sentinel-2**
- Tree canopy heights: **Meta & World Resources Institute** (CC BY 4.0)
- Live weather: **Open-Meteo** (CC BY 4.0)
