# Performance Guide

`flyagt` is tuned to stay smooth across both desktop GPUs and mobile/tablet browsers.

## Quality Presets (`G` key)
| Preset | Resolution Scale | Trees | Draw Radii (`near / mid / load`) | TAA | Target Device |
| --- | :---: | :---: | :---: | :---: | --- |
| **Smooth** | `0.78×` | `650` | `1200 / 3000 / 3400 m` | Off | Tablets & phones |
| **Balanced** | `0.90×` | `1150` | `1750 / 4400 / 5000 m` | Off | Laptops & mid-range GPUs |
| **High** | `1.00×` | `1800` | `2500 / 6000 / 7000 m` | Desktop | Desktop GPUs |

## Key Optimizations Built In
- **Single-draw-call Sculta landmarks:** Each `.glb` is merged into one `BufferGeometry` sharing `LM_VS`/`LM_FS`.
- **No `backdrop-filter: blur()` over WebGL:** Eliminates heavy compositor stalls on tablets and Windows browsers.
- **Responsive Governor (`js/govern.js`):** Samples frame times over `650 ms` windows with a `450 ms` settle pause to recover quickly from frame drops.
- **Clean sharp default lens:** Skips depth-of-field, grain, and halation passes until *Film look* is explicitly toggled on.
- **Service Worker (`sw.js`):** Caches `/data/*` tiles and all Sculta `.glb` models locally for instant repeat loads.
