# Contributing to flyagt

Thanks for helping improve **flyagt** — the live 3D simulation of Agartala, Tripura.

## Local Workflow
1. Ensure **Node.js 20.11+** is installed.
2. Start the LAN dev server:
   ```bash
   npm start
   ```
3. Run fast JS syntax verification across all core modules before committing:
   ```bash
   npm run verify
   ```

## Adding Agartala Landmarks (Sculta)
1. Find exact `[east, north]` coordinates relative to `origin [325500, 2636500]`:
   ```bash
   .\.venv\Scripts\python.exe pipeline\lookup.py --near <east> <north> --within 100
   ```
2. Author the landmark in `assets/sculta/<name>.sculta` and export to `data/models/<name>.glb`:
   ```bash
   sculta eval --strict --scene --out data/models/<name>.glb assets/sculta/<name>.sculta
   ```
3. Register the plot footprint in `js/extras/agartala/ground.js` so auto-generated buildings clear cleanly.
4. Load the `.glb` inside `js/extras/agartala/page.js` using `loadScultaGlb(...)`.

## Attribution
Always preserve the open-data credits for Overture Maps / OpenStreetMap (ODbL), Google Open Buildings 2.5D (CC BY 4.0), Copernicus Sentinel-2, Meta/WRI Canopy Height (CC BY 4.0), and Open-Meteo (CC BY 4.0).
