<div align="center">

# flyagt

**Fly Around Agartala, Tripura — Live 3D City & Flight Simulation in the Browser**

[![Verify flyagt](https://github.com/rosdebbu/flyagt/actions/workflows/verify.yml/badge.svg)](https://github.com/rosdebbu/flyagt/actions/workflows/verify.yml)
![Node](https://img.shields.io/badge/node-%3E%3D20.11-339933?logo=nodedotjs&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL2-000000?logo=threedotjs&logoColor=white)
![Sculta](https://img.shields.io/badge/Sculta-0.5.1%20GLB-d9136e)
![License](https://img.shields.io/badge/code%20license-MIT-blue)

![Live 3D Agartala Simulation — Desktop View](docs/agartala-desktop.jpg)

Real building footprints and satellite-measured heights across a **10 × 10 km** map of **Agartala, Tripura, India** (`23.8315° N, 91.2868° E`) — powered by Three.js, Web Workers, 16 custom GLSL shaders, **Sculta** watertight 3D landmarks, and real-time **Open-Meteo** weather.

<details>
<summary>📱 View Mobile / Tablet Screenshot (78 FPS, 4s load)</summary>
<p align="center"><img src="docs/agartala-phone.jpg" alt="Live 3D Agartala Simulation — Mobile View" width="320" /></p>
</details>

[Quick Start](#quick-start) · [Landmarks](#sculta-3d-landmarks) · [Controls](docs/CONTROLS.md) · [Architecture](docs/ARCHITECTURE.md) · [Performance](docs/PERFORMANCE.md) · [Roadmap](docs/ROADMAP.md) · [FAQ](docs/FAQ.md)

</div>

---

## Highlights

| Feature | Details |
| --- | --- |
| **Real Buildings** | **157,355** footprints (`129,299` with satellite-measured heights from **Google Open Buildings 2.5D**, `2,962` detailed polygon outlines) |
| **Roads & Rail** | **15,887** segments (**1,291 km**), including bridges and the Agartala–Akhaura rail corridor |
| **Urban Canopy** | **489,446** individual trees from **Meta / WRI** canopy height data |
| **Water & River** | **380** water shapes plus the **Haora River** course with animated boats & ferries |
| **Ground Imagery** | **0.0% cloud**, 100% coverage **Copernicus Sentinel-2** (`4096 × 4096` + `1750 × 1750`) |
| **Packed Size** | Entire 10 × 10 km city dataset fits in **~6 MB** of compressed 8-bit PNG tables |
| **Living Simulations** | Left-hand traffic, local green/yellow autos & blue e-rickshaws, motorbikes, pedestrians, birds, MBB Airport approaches |
| **Live Weather** | Real-time **Open-Meteo** weather sync (click **Live** in the dock) driving sky, rain, fog, and clock |
| **Flying Vehicle** | Custom **Agartala Flying Auto** (`TR 01 AG` / `আগরতলা · ত্রিপুরা`) |
| **PBR Shader Pass** | Animated water caustics, shoreline foam, ground-contact AO (`0–3.2 m`), micro-normals, road roughness map, backlit canopy SSS, Fresnel rim, selective bloom & ACES filmic tone mapping |

---

## Sculta 3D Landmarks

Flagship Agartala monuments are authored in **Sculta-Pipe** (`.sculta`), verified strictly watertight (`WT=ok NM=0 B=0`), exported to `.glb`, and rendered natively inside `flyagt`'s `LM_VS`/`LM_FS` shader in **one draw call per landmark** with real sun shadows, night warmth, and fog.

| Landmark | Coords `[east, north]` | GLB Size | Preview |
| --- | :---: | :---: | :---: |
| **Ujjayanta Palace** (1901) | `[-393, 785]` | 150.6 KB | [4-view](assets/sculta/ujjayanta_palace_quad.png) |
| **Ujjayanta Palace Royal Gate** | `[-393, 615]` | 32.3 KB | [4-view](assets/sculta/ujjayanta_gate_quad.png) |
| **Jagannath Bari Temple** | `[-570, 581]` | 63.3 KB | [4-view](assets/sculta/jagannath_bari_quad.png) |
| **Kunjaban Palace** (Raj Bhavan) | `[-24, 2733]` | 86.6 KB | [4-view](assets/sculta/kunjaban_palace_quad.png) |
| **New Capital Complex** (Assembly) | `[135, 3303]` | 54.6 KB | [4-view](assets/sculta/capital_complex_quad.png) |
| **Haora River Bridge** (Steel Arch) | `[-1464, -853]` | 71.5 KB | [4-view](assets/sculta/haora_bridge_quad.png) |
| **MBB Airport Terminal & ATC** | `[-4646, 6330]` | 38.4 KB | [4-view](assets/sculta/mbb_airport_quad.png) |
| **Rabindra Satabarshiki Bhavan** | `[-420, 960]` | 30.4 KB | [4-view](assets/sculta/rabindra_bhavan_quad.png) |
| **Astabal (Vivekananda) Stadium** | `[-675, 1242]` | 21.3 KB | [4-view](assets/sculta/astabal_stadium_quad.png) |
| **Heritage Park Entrance Gate** | `[41, 2296]` | 25.7 KB | [4-view](assets/sculta/heritage_gate_quad.png) |

---

## Quick Start

Requires **Node.js 20.11+**. No build step is needed for local flying:

```bash
git clone https://github.com/rosdebbu/flyagt.git
cd flyagt
npm start
```

Open:
- **PC:** `http://127.0.0.1:8000/`
- **Phone / Tablet (same Wi-Fi):** `http://<your-lan-ip>:8000/`

### Verify & Build
```bash
npm run ci           # Run full JS/MJS, all 10 Sculta GLB landmarks, and README link checks
npm run build    # Bundle static production site into dist/
```

---

## Controls

| Key / Button | Action |
| --- | --- |
| **`F`** / *Fly the auto* | Toggle flying mode (`Space`/`W` boost, `S` dive, `E` land, mouse to steer, `Esc` back to map) |
| **`W A S D`** / **`Q E`** / **`+ −`** | Move, rotate, and zoom in map mode |
| **`V`** / *Street* | Drop to street-level close-up of the active landmark |
| **`O`** / *Orbit* | Smoothly orbit around the active landmark |
| **`G`** / *Smooth · Balanced · High* | Cycle 3-tier quality presets for tablet or desktop |
| **`Shift + R`** | Smoothly reset camera back to Ujjayanta Palace |
| **`Live`** | Sync Agartala's real-time weather & clock via Open-Meteo |
| **`H`** / **`M`** | Hide/show HUD · Toggle ambient sound |

---

## Architecture

```text
flyagt/
├── assets/sculta/         # Parametric .sculta sources + 4-view studio PNG renders
├── data/                  # Packed 8-bit PNG 3D tiles, Sentinel-2 ground, river.json, models/*.glb
├── js/
│   ├── city.js            # Agartala config (UTM 46N, Asia/Kolkata, tour spots, auto palette, runway)
│   ├── engine.js          # Core Three.js renderer, shadows, tile streaming & post chain
│   ├── ui.js              # Atlas Editorial HUD, telemetry, search, Street/Orbit, hotkeys
│   ├── bird/              # Flying Agartala Auto (TR 01 AG) & flight physics
│   ├── extras/agartala/   # Zero-dependency GLB loader (glb.js), landmark placement & cleared plots
│   ├── mod/               # Weather (Open-Meteo), birds, lights, ambient sound, clean/film lens
│   ├── shade/             # 16 custom GLSL shaders (sky, water caustics, road roughness, canopy SSS)
│   └── traffic/           # Left-hand drive road graph, vehicle AI, pedestrians & river boats
├── pipeline/              # Python 3.12 open-data pipeline (Overture, 2.5D heights, Sentinel-2, WRI)
├── tools/                 # LAN server, bundler, JS/GLB verifier & Sculta batch exporter
└── .github/               # GitHub Actions CI workflow & issue templates
```

---

## Rebuild Map Data or Landmarks (Optional)

### Geospatial Pipeline (Python 3.12+)
```bash
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r pipeline/requirements.txt
.\.venv\Scripts\python.exe pipeline/build.py
```

### Sculta 3D Landmarks
Requires [`sculta`](https://github.com/wrong-nebula/sculta) (`npm install -g sculta-3d`):
```powershell
.\tools\build-sculta.ps1
```

---

## Credits & Licences

- **Code:** MIT License (built on the open-source [`flyaroundbkk`](https://github.com/pk-code-pk/flyaroundbkk) engine).
- **Buildings, roads, water & place names:** Overture Maps Foundation, © OpenStreetMap contributors (**ODbL**).
- **Building heights:** Google Open Buildings 2.5D Temporal (**CC BY 4.0**).
- **Ground & roof imagery:** contains modified **Copernicus Sentinel-2** data.
- **Tree canopy heights:** Meta and World Resources Institute (**CC BY 4.0**).
- **Live weather:** [Open-Meteo](https://open-meteo.com/) (**CC BY 4.0**).
- **Hero 3D landmarks:** Modeled with [`sculta`](https://github.com/wrong-nebula/sculta).
