// Agartala's 10 flagship 3D landmarks — all modeled in Sculta (.glb) and rendered natively in LM_VS/LM_FS
// with real sun shadows, night warmth, fog, and tone-mapping (1 draw call per landmark).
import { loadScultaGlb } from './glb.js';

export const mods = {
  sculta: {
    async init() {
      await Promise.all([
        loadScultaGlb('data/models/ujjayanta_palace.glb', { east: -393, north: 785, angle: -0.048 }),
        loadScultaGlb('data/models/ujjayanta_gate.glb', { east: -393, north: 615, angle: -0.048 }),
        loadScultaGlb('data/models/jagannath_bari.glb', { east: -570, north: 581, angle: 0.04 }),
        loadScultaGlb('data/models/kunjaban_palace.glb', { east: -24, north: 2733, angle: -0.03 }),
        loadScultaGlb('data/models/capital_complex.glb', { east: 135, north: 3303, angle: 0.0 }),
        loadScultaGlb('data/models/haora_bridge.glb', { east: -1464, north: -853, angle: 0.08 }),
        loadScultaGlb('data/models/mbb_airport.glb', { east: -4646, north: 6330, angle: -0.3 }),
        loadScultaGlb('data/models/rabindra_bhavan.glb', { east: -420, north: 960, angle: 0.02 }),
        loadScultaGlb('data/models/astabal_stadium.glb', { east: -675, north: 1242, angle: 0.0 }),
        loadScultaGlb('data/models/heritage_gate.glb', { east: 41, north: 2296, angle: 0.05 }),
      ]);
    },
  },
};

export const landmarks = [];
