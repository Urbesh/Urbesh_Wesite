/**
 * Interactive physical stations inside the wide-angle Director's Room
 * (darkroom_director_props_1797695799327.jpg, natural aspect 1408 x 768).
 */
export const ROOM_NATURAL_WIDTH = 1408;
export const ROOM_NATURAL_HEIGHT = 768;

export const RESUME_PDF_URL = '/images/profile.pdf';
export const RESUME_DOWNLOAD_NAME = 'Urbesh_Mondal_Resume.pdf';
export const RESUME_PAGE_IMAGES = [
  {
    src: '/assets/resume/page-1.avif',
    alt: 'Urbesh Mondal profile page 1',
    label: 'Page 1',
  },
  {
    src: '/assets/resume/page-2.avif',
    alt: 'Urbesh Mondal profile page 2',
    label: 'Page 2',
  },
];

export const ROOM_PROPS = [
  {
    id: 'chair',
    index: '01',
    propName: "Director's Chair",
    chapterTitle: 'Resume & Links',
    u: 0.352,
    v: 0.642,
    sound: 'rustle',
  },
  {
    id: 'clapperboard',
    index: '02',
    propName: 'Clapperboard',
    chapterTitle: 'The Director',
    u: 0.438,
    v: 0.592,
    sound: 'clap',
  },
  {
    id: 'desk',
    index: '03',
    propName: 'Wooden Workbench',
    chapterTitle: 'Inspect the Desk',
    u: 0.545,
    v: 0.652,
    sound: 'rustle',
  },
  {
    id: 'enlarger',
    index: '04',
    propName: 'Optical Enlarger',
    chapterTitle: 'The Craft',
    u: 0.679,
    v: 0.425,
    sound: 'shutter',
  },
  {
    id: 'filmstrips',
    index: '05',
    propName: '35mm Negatives',
    chapterTitle: 'The Journey',
    u: 0.768,
    v: 0.515,
    sound: 'rustle',
  },
];

/**
 * Overhead top-down Director's Desk photograph (desk_topdown_view_1797706239963.jpg)
 * and exact normalized (u, v) coordinates of the two physical objects placed on it.
 */
export const DESK_IMAGE_SRC = '/src/assets/images/desk_topdown_view_1797706239963.avif';
export const DESK_NATURAL_WIDTH = 1408;
export const DESK_NATURAL_HEIGHT = 768;

export const DESK_ITEMS = [
  {
    id: 'album',
    index: '01',
    propName: 'Leather Photo Album',
    chapterTitle: "Director's Album",
    u: 0.355,
    v: 0.515,
    sound: 'page',
  },
  {
    id: 'unexposed-reel',
    index: '02',
    propName: '35mm Film Spool',
    chapterTitle: 'Unexposed Reel',
    u: 0.695,
    v: 0.505,
    sound: 'metal',
  },
];

export const UNEXPOSED_REEL_IMAGE_SRC = '/src/assets/images/unexposed_reel_macro_1797706239128.avif';

export const DIRECTOR_SLATE_DATA = {
  production: 'UM STUDIO',
  director: 'URBESH MONDAL',
  scene: '01',
  take: '04',
  role: 'AI / ML ENGINEER',
  name: 'Urbesh Mondal',
  education: 'Haldia Institute of Technology (2023 – 2027)',
  focus: 'AI · Machine Learning · Data',
  status: 'Open to Opportunities',
};

export const JOURNEY_FRAMES = [
  { code: '01A', era: 'Engineering', title: 'Learning from data', caption: 'At Haldia Institute of Technology I study artificial intelligence and machine learning. I like turning questions into experiments I can measure.' },
  { code: '02A', era: 'Retrieval', title: 'A lecture, searchable', caption: 'I built an offline study tool that transcribes a lecture and takes me back to the moment a topic came up.' },
  { code: '03A', era: 'Formula 1', title: 'Reading the race', caption: 'PitWall AI brings my love of racing into my engineering work. I am starting with predicting the next lap before tackling pit strategy.' },
];

export const UNEXPOSED_REEL_DATA = {
  code: '04A',
  tag: 'UNEXPOSED',
  stock: '35MM · UNDEVELOPED',
  title: 'Reel Still Rolling',
  caption:
    'Still shooting — internships, deeper systems work, and the next chapters waiting to be exposed onto the roll.',
  note: 'Stored sealed inside the bench canister until the next frame is ready to develop.',
};

/**
 * Tactile scrapbook spreads mounted onto the blank cotton pages of the open
 * leather Photo Album (album_open_spread_1797706239869.jpg). Swap any `src`
 * below with your own real photos whenever you want to update the album.
 */
export const ALBUM_TITLE_PAGE = {
  stamp: 'ARCHIVE VOL. I · 2023 – 2027',
  title: 'Data & Motion:\nVol. I',
  subtitle: 'A visual notebook of projects, race weekends and places that inspire me.',
};

export const PHOTO_ALBUM_SPREADS = [
  {
    id: 'spread-01',
    label: 'Frames 01–02',
    left: {
      pageNum: '01',
      stamp: "STUDIO · 01",
      heading: 'The workbench',
      description: 'A visual study of the space between an idea and a working prototype.',
      photos: [
        {
          src: '/src/assets/images/album_hackathon_bench_1797705403282.avif',
          alt: 'Late-night hackathon desk with glowing laptop, brass trophy cup, breadboard wires, and coffee mug',
          tilt: -2.2,
          objectPosition: '46% 78%',
          zoom: 1.25,
          tapeVariant: 'diagonal-a',
        },
        {
          src: '/src/assets/images/album_midnight_desk_1797705404067.avif',
          alt: 'Late-night wooden desk with analog camera, steaming chai, headphones, and open sketchbook',
          tilt: 2.0,
          objectPosition: '50% 56%',
          zoom: 1.04,
          tapeVariant: 'top-center',
        },
        {
          isEmptySlot: true,
          tilt: -1.4,
          slotLabel: "FIRST DRAFT",
        },
      ],
    },
    right: {
      pageNum: '02',
      stamp: 'CITY STUDY',
      heading: 'City After Dusk',
      description: 'Dust rising along the riverside, crowded evening walks, and a city that never seems to be in a hurry. This is home.',
      photos: [
        {
          src: '/src/assets/images/Haldia_riverside.avif',
          alt: 'People strolling along the Haldia riverside at golden hour, with boats and distant port cranes',
          tilt: 1.6,
          objectPosition: '50% 50%',
          zoom: 1.02,
          tapeVariant: 'top-center',
        },
        {
          isEmptySlot: true,
          tilt: -1.9,
          slotLabel: 'RIVER SIDE 35MM',
        },
      ],
    },
  },
  {
    id: 'spread-02',
    label: 'Frames 03–04',
    left: {
      pageNum: '03',
      stamp: 'FORMULA 1 · LIGHTS OUT',
      heading: 'Beyond the Checkered Flag',
      description: 'I came for the speed, stayed for the engineering, the strategy, and the stories hidden in every lap.',
      photos: [
        {
          src: '/src/assets/images/F1 sunset.webp',
          alt: 'Formula 1 racing car speeding through a circuit at golden hour',
          tilt: -1.8,
          objectPosition: '50% 54%',
          zoom: 1.04,
          tapeVariant: 'diagonal-b',
        },
        {
          src: '/src/assets/images/F1_crew.webp',
          alt: 'Formula 1 mechanics working on the front suspension',
          tilt: 2.1,
          objectPosition: '50% 50%',
          zoom: 1.0,
          tapeVariant: 'top-center',
        },
        {
          isEmptySlot: true,
          tilt: -1.3,
          slotLabel: 'BOX BOX BOX',
        },
      ],
    },
    right: {
      pageNum: '04',
      stamp: 'TRAVEL DIARIES',
      heading: 'Somewhere Along the Way',
      description: 'From the turquoise waters of Andaman to the timeless ghats of Banaras, collecting stories wherever I go.',
      photos: [
        {
          src: '/src/assets/images/Andaman.avif',
          alt: 'Turquoise waters and tropical beaches of the Andaman Islands',
          tilt: 1.7,
          objectPosition: '50% 50%',
          zoom: 1.02,
          tapeVariant: 'diagonal-a',
        },
        {
          src: '/src/assets/images/Banaras.webp',
          alt: 'Amber-lit ghats of Banaras overlooking wooden boats and golden reflections on the Ganga at night',
          tilt: -2.0,
          objectPosition: '50% 50%',
          zoom: 1.0,
          tapeVariant: 'top-center',
        },
        {
          isEmptySlot: true,
          tilt: 1.4,
          slotLabel: 'NEXT DESTINATION',
        },
      ],
    },
  },
  {
    id: 'spread-03',
    label: 'Frames 05–06',
    left: {
      pageNum: '05',
      stamp: 'OFF-SCREEN · 2026',
      heading: 'Quiet Hours',
      description: 'No deadlines — just warm chai, film grain, and ideas for the next model.',
      photos: [
        {
          src: '/src/assets/images/album_midnight_desk_1797705404067.avif',
          alt: 'Late-night wooden desk with analog camera, steaming chai, headphones, and open sketchbook',
          tilt: -1.6,
          objectPosition: '50% 56%',
          zoom: 1.04,
          tapeVariant: 'top-center',
        },
        {
          src: '/src/assets/images/album_hackathon_bench_1797705403282.avif',
          alt: 'Hardware bench with microcontroller wiring and glowing monitor',
          tilt: 2.2,
          objectPosition: '50% 60%',
          zoom: 1.12,
          tapeVariant: 'diagonal-b',
        },
        {
          isEmptySlot: true,
          tilt: -1.2,
          slotLabel: 'WORKBENCH 03',
        },
      ],
    },
    right: {
      pageNum: '06',
      stamp: 'NEXT PRINT · OPEN',
      heading: 'Next Exposures',
      description: 'Archival corner mounts reserved for upcoming wins, travels, and shipped builds.',
      photos: [
        {
          isEmptySlot: true,
          tilt: -1.8,
          slotLabel: 'FRAME 06A',
        },
        {
          isEmptySlot: true,
          tilt: 1.9,
          slotLabel: 'FRAME 06B',
        },
      ],
    },
  },
];

export const ENLARGER_EASEL_IMAGE_SRC = '/src/assets/images/enlarger_easel_topdown_1797750662367.avif';

/**
 * Pure craft & discipline plates exposed directly onto the photographic fiber
 * paper inside the darkroom enlarger easel. Intentionally separate from the
 * Work reel and Journey strip — zero repeated project entries.
 */
export const ENLARGER_FILTERS = [
  {
    id: 'optics',
    plate: '01',
    label: "Data",
    gelRgb: '56, 134, 174',
    safelight: 'rgba(56, 152, 198, 0.24)',
    heading: "Exploring data",
    note: "I compare lap times, stints and tyre age to see how race pace changes.",
    tools: ["Python", "pandas", "Matplotlib"],
    mode: 'prism',
  },
  {
    id: 'embedded',
    plate: '02',
    label: "Modelling",
    gelRgb: '186, 74, 38',
    safelight: 'rgba(218, 92, 46, 0.26)',
    heading: "Predictive models",
    note: "I compare Ridge regression and simple baselines on held-out laps.",
    tools: ["scikit-learn", "Ridge", "Random Forest"],
    mode: 'circuit',
  },
  {
    id: 'systems',
    plate: '03',
    label: "Local AI",
    gelRgb: '108, 72, 172',
    safelight: 'rgba(136, 94, 212, 0.24)',
    heading: "Offline retrieval",
    note: "I turn speech into searchable text with timestamps.",
    tools: ["Whisper", "ChromaDB", "Ollama"],
    mode: 'vectors',
  },
  {
    id: 'interfaces',
    plate: '04',
    label: "Apps",
    gelRgb: '164, 108, 36',
    safelight: 'rgba(216, 148, 56, 0.24)',
    heading: "Building tools",
    note: "I build interfaces for single predictions and CSV batch jobs.",
    tools: ["Streamlit", "Flask", "Python"],
    mode: 'grid',
  },
];

