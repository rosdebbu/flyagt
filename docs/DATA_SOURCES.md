# Agartala Data Sources & Attribution

`flyagt` covers a **10 × 10 km** area centered on **Agartala, Tripura, India** (`23.8315° N, 91.2868° E`, UTM Zone 46N, origin `[325500, 2636500]`).

## Dataset Metrics (`data/` — ~6 MB packed)
- **Buildings:** `157,355` real footprints (`129,299` satellite-measured heights, `2,962` detailed polygon outlines, `6` towers on podiums)
- **Roads & Rail:** `15,887` segments (`1,291 km`, including `27` rail lines and bridges up to `14 m`)
- **Trees:** `489,446` individual trees (median height `7.9 m`)
- **Water:** `380` shapes (`1.3 km²`) + Haora River course (`data/river.json`)
- **Satellite Imagery:** `0.0%` cloud, `100.0%` coverage Sentinel-2 (`4096 × 4096` + `1750 × 1750`, natural mean `RGB [73, 73, 68]`)
- **Sculta Landmarks:** `10` custom watertight `.glb` models (`WT=ok NM=0 B=0`)

## Licences & Required Attribution
| Layer | Source | Licence |
| --- | --- | --- |
| Buildings, roads, water, places | Overture Maps Foundation, © OpenStreetMap contributors | ODbL |
| Building heights | Google Open Buildings 2.5D Temporal | CC BY 4.0 |
| Ground & roof colours | Copernicus Sentinel-2 | Free to use with attribution |
| Tree canopy heights | Meta & World Resources Institute | CC BY 4.0 |
| Live weather | Open-Meteo | CC BY 4.0 |
| Engine code | `flyagt` / `flyaroundbkk` | MIT |
