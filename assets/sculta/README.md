# Sculta 3D Landmarks for Agartala (`flyagt`)

All flagship hero landmarks in `flyagt` are authored in **Sculta-Pipe** (`.sculta`), compiled with strict watertight manifold verification (`WT=ok NM=0 B=0`) to binary `.glb` under `data/models/`, and loaded in a single draw call per landmark via `js/extras/agartala/glb.js`.

| Landmark | Source | Export | Coords `[east, north]` | Size |
| --- | --- | --- | --- | --- |
| Ujjayanta Palace | `ujjayanta_palace.sculta` | `data/models/ujjayanta_palace.glb` | `[-393, 785]` | 150.6 KB |
| Ujjayanta Palace Royal Gate | `ujjayanta_gate.sculta` | `data/models/ujjayanta_gate.glb` | `[-393, 615]` | 32.3 KB |
| Jagannath Bari | `jagannath_bari.sculta` | `data/models/jagannath_bari.glb` | `[-570, 581]` | 63.3 KB |
| Kunjaban Palace | `kunjaban_palace.sculta` | `data/models/kunjaban_palace.glb` | `[-24, 2733]` | 86.6 KB |
| New Capital Complex | `capital_complex.sculta` | `data/models/capital_complex.glb` | `[135, 3303]` | 54.6 KB |
| Haora River Bridge | `haora_bridge.sculta` | `data/models/haora_bridge.glb` | `[-1464, -853]` | 71.5 KB |
| MBB Airport Terminal | `mbb_airport.sculta` | `data/models/mbb_airport.glb` | `[-4646, 6330]` | 38.4 KB |
| Rabindra Satabarshiki Bhavan | `rabindra_bhavan.sculta` | `data/models/rabindra_bhavan.glb` | `[-420, 960]` | 30.4 KB |
| Swami Vivekananda (Astabal) Stadium | `astabal_stadium.sculta` | `data/models/astabal_stadium.glb` | `[-675, 1242]` | 21.3 KB |
| Heritage Park Entrance Gate | `heritage_gate.sculta` | `data/models/heritage_gate.glb` | `[41, 2296]` | 25.7 KB |

## Rebuild All Models
```powershell
.\tools\build-sculta.ps1
```
