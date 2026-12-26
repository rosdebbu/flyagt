// Agartala's hand-crafted 3D hero landmarks.
// Coordinates are metres [east, north] from origin [325500, 2636500] in js/city.js.
import { M } from '../../build.js';
export const mods = {};

const SQUARE = [
  [0.5, 0.5],
  [0.5, -0.5],
  [-0.5, -0.5],
  [-0.5, 0.5],
];

const OCTAGON = Array.from({ length: 8 }, (_, i) => {
  const a = ((i + 0.5) * Math.PI) / 4;
  return [Math.cos(a) * 0.52, Math.sin(a) * 0.52];
});

export const landmarks = [
  {
    // Ujjayanta Palace (1901) — Iconic white neoclassical/Mughal royal palace with 3 domes & colonnaded wings
    name: 'Ujjayanta Palace',
    x: -393,
    y: 785,
    f(b) {
      b.at(-393, 785, -0.048);
      const WHITE = 0xf4f2ec;
      const CREAM = 0xe8e2d5;
      const STONE = 0xd4cec2;
      const GOLD = 0xd8a83c;
      const LAMP = 0xffe4a8;

      // Raised marble plinth & grand southern entrance terrace
      b.ink(STONE, M.stone).box(0, 0, 0, 118, 1.8, 42);
      b.ink(STONE, M.stone).box(0, 0, -24, 28, 1.2, 10);

      // Main two-storey palatial wings (east-west ~110 m)
      b.ink(WHITE, M.rooms).box(0, 1.8, 0, 108, 11.5, 22);
      // Central projecting grand hall & southern portico
      b.ink(WHITE, M.rooms).box(0, 1.8, -5, 34, 13.5, 28);
      // Twin projecting east & west end pavilions
      for (const s of [-1, 1]) {
        b.ink(WHITE, M.rooms).box(s * 44, 1.8, -3, 22, 12.8, 28);
        // Corner balustrades & parapets
        b.ink(CREAM, M.stone).box(s * 44, 14.6, -3, 23, 1.1, 29);
      }
      // Roofline cornice along main wings
      b.ink(CREAM, M.stone).box(0, 13.3, 0, 110, 1.0, 23.5);
      b.ink(CREAM, M.stone).box(0, 15.3, -5, 35.5, 1.2, 29.5);

      // Classical white colonnade pillars along the southern facade
      b.ink(WHITE, M.white);
      for (let x = -34; x <= 34; x += 4.2) {
        b.rod([x, 1.8, -19.2], [x, 13.4, -19.2], 0.42, 0.36, 8);
      }

      // Central grand Mughal dome (peaks ~26 m)
      b.push().move(0, 16.5, -2);
      b.ink(CREAM, M.stone).loft(
        [
          [8.6, 0],
          [8.6, 2.8],
          [7.8, 3.2],
        ],
        16,
      );
      b.ink(WHITE, M.white).loft(
        [
          [7.8, 3.2],
          [8.1, 5.2],
          [7.2, 7.6],
          [4.8, 9.8],
          [1.8, 11.2],
          [0, 12.0],
        ],
        20,
      );
      b.ink(GOLD, M.gold).rod([0, 11.8, 0], [0, 15.2, 0], 0.22, 0.05, 8);
      b.pop();

      // Flanking east & west domes over the side pavilions
      for (const s of [-1, 1]) {
        b.push().move(s * 44, 15.7, -3);
        b.ink(CREAM, M.stone).loft(
          [
            [5.6, 0],
            [5.6, 2.0],
            [5.0, 2.3],
          ],
          14,
        );
        b.ink(WHITE, M.white).loft(
          [
            [5.0, 2.3],
            [5.2, 3.8],
            [4.4, 5.4],
            [2.6, 6.8],
            [0, 7.8],
          ],
          16,
        );
        b.ink(GOLD, M.gold).rod([0, 7.6, 0], [0, 9.8, 0], 0.16, 0.04, 8);
        b.pop();
      }

      // Warm heritage uplights along the palace facade & gardens
      b.ink(LAMP, M.lamp);
      for (const x of [-44, -22, -8, 8, 22, 44]) {
        b.box(x, 2.1, -20.5, 1.2, 0.5, 0.5);
      }
      // Mughal garden central fountain plaza south of the palace
      b.ink(STONE, M.stone).box(0, 0, -52, 18, 0.7, 36);
      b.ink(LAMP, M.lamp).box(0, 0.9, -52, 2.4, 0.5, 2.4);
    },
  },
  {
    // Jagannath Bari — Iconic vibrant orange-red temple with octagonal shikhara spires
    name: 'Jagannath Bari',
    x: -570,
    y: 581,
    f(b) {
      b.at(-570, 581, 0.04);
      const ORANGE = 0xe86222;
      const DEEP_ORANGE = 0xc84814;
      const CREAM = 0xf4e4c8;
      const GOLD = 0xe4b238;
      const LAMP = 0xffd278;

      // Stepped temple platform
      b.ink(CREAM, M.stone).box(0, 0, 0, 26, 1.6, 24);
      // Main octagonal sanctuary base
      b.ink(ORANGE, M.stone).loft(
        [
          [16, 1.6],
          [16, 8.2],
          [14.5, 8.8],
        ],
        OCTAGON,
      );
      // Ornate white/cream trim bands
      b.ink(CREAM, M.white).loft(
        [
          [16.4, 5.0],
          [16.4, 5.6],
        ],
        OCTAGON,
      );
      b.ink(CREAM, M.white).loft(
        [
          [15.2, 8.6],
          [15.2, 9.2],
        ],
        OCTAGON,
      );
      // Central tall stepped shikhara spire (peaks ~24 m)
      b.ink(ORANGE, M.tile).loft(
        [
          [13.0, 9.2],
          [11.4, 12.2],
          [9.2, 15.2],
          [6.6, 18.0],
          [3.8, 20.6],
          [1.6, 22.4],
          [0, 23.4],
        ],
        OCTAGON,
      );
      // Golden kalasha finial & chakra
      b.ink(GOLD, M.gold).rod([0, 23.0, 0], [0, 26.2, 0], 0.3, 0.06, 8);
      b.ink(GOLD, M.gold).loft(
        [
          [0.9, 23.6],
          [1.2, 24.2],
          [0.4, 24.8],
        ],
        12,
      );

      // Four corner sub-spires (panchayatana style)
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          b.push().move(sx * 7.8, 8.6, sz * 7.2);
          b.ink(DEEP_ORANGE, M.tile).loft(
            [
              [4.2, 0],
              [3.4, 3.2],
              [2.0, 6.2],
              [0, 8.2],
            ],
            OCTAGON,
          );
          b.ink(GOLD, M.gold).rod([0, 8.0, 0], [0, 9.5, 0], 0.14, 0.04, 6);
          b.pop();
        }
      }
      // Entrance mandapa & evening temple glow
      b.ink(CREAM, M.white).box(0, 1.6, -11, 8, 5.8, 5);
      b.ink(LAMP, M.lamp).box(0, 5.2, -13.6, 3.6, 0.6, 0.5);
    },
  },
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
      // Central cupola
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
