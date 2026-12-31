// Ground plots cleared for Agartala's hand-crafted 3D hero landmarks.
// Workers read this too: numbers only, no three.js, nothing from the page.
// Each plot is [west, south, east, north] in metres from origin [325500, 2636500].
const PLOTS = [
  [-455, 748, -325, 815],     // Ujjayanta Palace main footprint
  [-408, 608, -378, 622],     // Ujjayanta Palace Royal Gate
  [-586, 566, -554, 596],     // Jagannath Bari compound
  [-50, 2712, 6, 2754],       // Kunjaban Palace
  [92, 3282, 178, 3324],      // New Capital Complex Assembly hall
  [-1525, -870, -1403, -836], // Haora River steel arch bridge
  [-4720, 6295, -4560, 6370], // MBB Airport integrated terminal
  [-456, 932, -384, 990],     // Rabindra Satabarshiki Bhavan
  [-746, 1192, -616, 1292],   // Swami Vivekananda Maidan (Astabal) Stadium
  [26, 2286, 56, 2306],       // Heritage Park Entrance Gate
];

export const cleared = (x, y) => PLOTS.some(([w, s, e, n]) => x > w && x < e && y > s && y < n);
