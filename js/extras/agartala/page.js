// Agartala's hand-crafted 3D hero landmarks.
// Flagship monuments (Ujjayanta Palace & Jagannath Bari) are modeled in Sculta (.glb) and loaded natively into LM_VS/LM_FS;
// Kunjaban Palace & New Capital Complex use flyagt's procedural solid builder.
import { M } from '../../build.js';
import { loadScultaGlb } from './glb.js';

export const mods = {
  sculta: {
    async init() {
      await Promise.all([
        loadScultaGlb('data/models/ujjayanta_palace.glb', { east: -393, north: 785, angle: -0.048 }),
        loadScultaGlb('data/models/jagannath_bari.glb', { east: -570, north: 581, angle: 0.04 }),
      ]);
    },
  },
};

const SQUARE = [
  [0.5, 0.5],
  [0.5, -0.5],
  [-0.5, -0.5],
  [-0.5, 0.5],
];

export const landmarks = [
  {
    // Kunjaban Palace (Raj Bhavan, 1917) — Hilltop royal palace north of the city
    name: 'Kunjaban Palace',
    x: -24,
    y: 2733,
    f(b) {
      b.at(-24, 2733, -0.03);
      const IVORY = 0xf2ece0;
      const TERRACOTTA = 0xb85838;
      const STONE = 0xd6cfc0;
      const GOLD = 0xd4a43a;

      b.ink(STONE, M.stone).box(0, 0, 0, 48, 2.2, 34);
      b.ink(IVORY, M.rooms).box(0, 2.2, 0, 42, 10.5, 24);
      b.ink(IVORY, M.rooms).box(0, 2.2, -4, 16, 12.0, 28);
      b.ink(TERRACOTTA, M.tile).box(0, 12.7, 0, 43.5, 1.4, 25.5, 0.92);
      b.ink(IVORY, M.white).loft(
        [
          [4.6, 14.1],
          [4.6, 16.4],
          [3.6, 18.6],
          [1.6, 20.0],
          [0, 20.6],
        ],
        16,
      );
      b.ink(GOLD, M.gold).rod([0, 20.4, 0], [0, 22.4, 0], 0.14, 0.04, 8);
    },
  },
  {
    // New Capital Complex — Tripura Legislative Assembly & Secretariat
    name: 'New Capital Complex',
    x: 135,
    y: 3303,
    f(b) {
      b.at(135, 3303, 0.0);
      const SAND = 0xe6dcc8;
      const GLASS = 0x5c7c94;
      const DOME = 0xd8c8a8;
      const GOLD = 0xd8a83c;

      b.ink(SAND, M.rooms).box(0, 0, 0, 74, 14, 30);
      b.ink(GLASS, M.glass).box(0, 2, -15.2, 46, 10, 0.6);
      b.ink(SAND, M.stone).loft(
        [
          [14, 14],
          [14, 16.5],
          [12, 17],
        ],
        SQUARE,
      );
      b.ink(DOME, M.white).loft(
        [
          [9.5, 17],
          [9.6, 19.8],
          [7.4, 23.2],
          [3.5, 25.5],
          [0, 26.6],
        ],
        20,
      );
      b.ink(GOLD, M.gold).rod([0, 26.4, 0], [0, 29.2, 0], 0.2, 0.05, 8);
    },
  },
];
