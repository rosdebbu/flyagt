// Agartala, Tripura — 3D live city configuration.
// Places are metres from `origin` (UTM 46N): [east, north]. In three.js x is east, y is up and z is minus north.
/* prettier-ignore */
export const CITY = {
  id: 'agartala',
  name: 'Agartala',
  title: 'Agartala in 3D',
  utm: 46,
  south: false,
  origin: [325500, 2636500],
  grid: { x: -5000, y: -5000, nx: 2, ny: 2 },

  // Opening flight loop gliding over Ujjayanta Palace, Jagannath Bari, City Centre and Rabindra Kanan
  start: {
    lat: 23.8315, lon: 91.2868, at: [-393, 785], d: 650, yaw: 0.35, pit: 0.32,
    spot: 'ujjayanta',
    hour: 15.2,
    weather: 'clear',
    still: { at: [-393, 785], height: 22, distance: 260, turn: 165, tilt: 16 },
    lead: 3,
    flight: [
      [-640, 460, 48], [-560, 560, 42], [-470, 660, 38],
      [-370, 690, 36], [-240, 740, 42], [-170, 860, 50], [-250, 990, 56],
      [-410, 1070, 58], [-580, 1080, 56], [-710, 980, 52], [-760, 820, 46],
      [-740, 640, 42], [-660, 480, 44], [-520, 390, 48], [-340, 420, 50],
      [-210, 540, 46], [-260, 670, 38],
    ],
  },
  extras: 'agartala',

  // ---- page copy & credits ----
  local: 'আগরতলা',
  lang: 'bn',
  timeZone: 'Asia/Kolkata',
  about: 'A live 3D flight simulation of Agartala, Tripura: 157,000+ real building footprints with satellite-measured heights, real roads and railway lines, over 540,000 trees, custom 3D models of Ujjayanta Palace, Jagannath Bari, and Kunjaban Palace, plus animated traffic, birds, and live Agartala weather.',
  cover: 'load.jpg',
  credit: '© OpenStreetMap contributors, Overture, Google, Copernicus, Meta/WRI',
  credits: [
    'Buildings, roads, water and place names: Overture Maps Foundation, © OpenStreetMap contributors (ODbL)',
    'Building heights: Google Open Buildings 2.5D Temporal (CC BY 4.0)',
    'Ground & roof colours: contains modified Copernicus Sentinel-2 data',
    'Tree canopy heights: Meta and World Resources Institute (CC BY 4.0)',
    'Live weather: Open-Meteo (CC BY 4.0)',
  ],

  // ---- local character ----
  drive: 'left',
  tuktuks: true, // Agartala auto-rickshaws & e-rickshaws
  motorbikes: 0.75,
  taxiShare: 0.45,
  // Local Agartala street colours: green/yellow autos, blue e-rickshaws, white & silver cabs
  taxis: [
    [[0.02, 0.28, 0.08], 1], [[0.02, 0.28, 0.08], 1], [[0.02, 0.28, 0.08], 1],
    [[0.04, 0.34, 0.72], 0], [[0.04, 0.34, 0.72], 0],
    [[0.78, 0.78, 0.80], 0], [[0.72, 0.14, 0.08], 0],
  ],
  climate: { latitude: 23.83, declination: 12, noon: 11.9 },
  ground: [
    [-25000, -25000, 50000, 50000],
    [-8750, -8750, 17500, 17500],
  ],
  avenues: [-2500, 2500],
  middle: [-450, 650],
  oldTown: [-750, 400, 1600],
  // Evening commercial lights along Battala – City Centre – Shakuntala Road – Post Office Chowmuhani
  neon: [
    [-1320, -80], [-1150, 40], [-980, 150], [-810, 230], [-635, 300],
    [-560, 420], [-510, 540], [-420, 620],
  ],
  crowds: [
    [-1320, -80], [-980, 150], [-635, 300], [-510, 540], [-395, 720],
  ],
  // Lush Agartala parks & grounds
  parks: [
    [-395, 690, 160],  // Ujjayanta Mughal Gardens
    [-473, 1029, 140], // Rabindra Kanan
    [-675, 1242, 180], // Astabal / Swami Vivekananda Maidan
    [41, 2296, 220],   // Heritage Park
    [-24, 2733, 190],  // Kunjaban Palace Grounds
  ],
  bare: [[-675, 1242, 110]], // open stadium pitch at Swami Vivekananda Maidan
  water: [0.055, 0.095, 0.075],
  lakes: [
    [-480, 650, 75, 65], // Ujjayanta West Lake
    [-305, 650, 75, 65], // Ujjayanta East Lake
  ],
  ponds: [
    [-555, 535, 45, 45], // Jagannath Dighi
    [-210, 820, 45, 40], // Laxmi Narayan Bari Pond
  ],
  pigeons: [
    [-393, 750, 28, 40], [-570, 580, 26, 28], [-675, 1242, 30, 55],
    [-635, 300, 28, 30], [-473, 1029, 26, 36],
  ],
  // Maharaja Bir Bikram (MBB) Airport runway approach
  runway: { at: [-4646, 6330], heading: 162 },
  // Animated boats gliding along the Haora River
  boats: [
    ['long', 10, 4.5, 0.35],
    ['ferry', 4, 2.2, 0],
  ],

  // ---- Agartala landmarks: id, name, Bengali name, east, north, look-at height, distance, turn, tilt, best hour, fact, label height ----
  spots: [
    ['ujjayanta', 'Ujjayanta Palace', 'উজ্জয়ন্ত প্রাসাদ', -393, 785, 16, 240, 165, 16, 15.2, 'Built in 1901 by Maharaja Radha Kishore Manikya, now the Tripura State Museum.', 36],
    ['jagannath', 'Jagannath Bari', 'জগন্নাথ বাড়ি', -570, 581, 12, 170, 140, 18, 15.4, '19th-century temple with vibrant terracotta orange octagonal spires beside the palace.', 30],
    ['kunjaban', 'Kunjaban Palace', 'কুঞ্জবন প্রাসাদ', -24, 2733, 14, 260, 160, 15, 8.5, 'Built in 1917 by Maharaja Birendra Kishore Manikya; today the Governor’s residence.', 32],
    ['heritage-park', 'Heritage Park', 'হেরিটেজ পার্ক', 41, 2296, 10, 380, 130, 22, 16.2, 'Lush landscaped park showcasing Tripura’s miniature monuments and native flora.', 26],
    ['rabindra-kanan', 'Rabindra Kanan', 'রবীন্দ্র কানন', -473, 1029, 10, 320, 190, 20, 9.2, 'Historic green garden near Ujjayanta Palace named in honour of Rabindranath Tagore.', 26],
    ['rabindra-bhavan', 'Rabindra Bhavan', 'রবীন্দ্র শতবার্ষিকী ভবন', -420, 960, 12, 230, 165, 16, 16.0, 'Agartala’s premier cultural auditorium and convention hall near Rabindra Kanan.', 28],
    ['astabal', 'Vivekananda Maidan', 'বিবেকানন্দ ময়দান', -675, 1242, 10, 420, 120, 24, 17.4, 'Agartala’s central civic ground and stadium, known locally as Astabal Maidan.', 28],
    ['city-centre', 'City Centre & Paradise Chowmuhani', 'সিটি সেন্টার', -635, 300, 14, 340, 40, 20, 18.8, 'The bustling commercial heart of Agartala, glowing with shops after dusk.', 34],
    ['capital-complex', 'New Capital Complex', 'নতুন রাজধানী কমপ্লেক্স', 135, 3303, 16, 440, 155, 18, 10.0, 'Administrative hub housing the Tripura Legislative Assembly and State Secretariat.', 36],
    ['battala', 'Battala & Haora River', 'বটতলা ও হাওড়া নদী', -1322, -80, 12, 520, 210, 22, 17.6, 'Historic market hub near the banks of the Haora River.', 30],
    ['haora-bridge', 'Haora River Bridge', 'হাওড়া সেতু', -1464, -853, 14, 240, 210, 16, 16.5, 'Steel bowstring arch bridge spanning the Haora River beside the boat channel.', 28],
    ['mbb-airport', 'MBB Airport', 'এমবিবি বিমানবন্দর', -4646, 6330, 16, 360, 150, 18, 15.8, 'Maharaja Bir Bikram Airport integrated terminal and ATC tower serving Tripura.', 44],
    ['station', 'Agartala Railway Station', 'আগরতলা রেলওয়ে স্টেশন', -161, -3505, 12, 520, 30, 22, 9.5, 'Gateway terminal connecting Tripura to India’s broad-gauge network and the Akhaura link.', 30],
  ],
  tour: ['ujjayanta', 'jagannath', 'rabindra-kanan', 'astabal', 'city-centre', 'heritage-park', 'kunjaban', 'capital-complex', 'battala', 'station'],
  passing: [
    ['Ujjayanta Palace', 'উজ্জয়ন্ত প্রাসাদ', -393, 785, 140],
    ['Jagannath Bari', 'জগন্নাথ বাড়ি', -570, 581, 100],
    ['Rabindra Kanan', 'রবীন্দ্র কানন', -473, 1029, 120],
    ['Astabal Maidan', 'আস্তাবল ময়দান', -675, 1242, 150],
    ['City Centre', 'সিটি সেন্টার', -635, 300, 120],
    ['Battala', 'বটতলা', -1322, -80, 150],
    ['Heritage Park', 'হেরিটেজ পার্ক', 41, 2296, 160],
    ['Kunjaban', 'কুঞ্জবন', -24, 2733, 160],
    ['New Capital Complex', 'নতুন রাজধানী কমপ্লেক্স', 135, 3303, 180],
    ['Haora River', 'হাওড়া নদী', -1464, -853, 160],
    ['MBB Airport Approach', 'এমবিবি বিমানবন্দর', -4646, 6330, 320],
    ['Agartala Railway Station', 'আগরতলা রেলওয়ে স্টেশন', -161, -3505, 220],
    ['Ujjayanta Twin Lakes', 'উজ্জয়ন্ত দীঘি', -393, 650, 140],
  ],
};
