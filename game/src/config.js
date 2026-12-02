// Every tuning number and colour in one place. The garden is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const SEASON_DAYS = 6;
export const DAYS_PER_SEASON = SEASON_DAYS * 4;

/** How many days a whole year lasts: four seasons of six days. */
export const YEAR_DAYS = SEASON_DAYS * 4;

/** Beds are laid out in this many rows and columns across the field's playable area. */
export const BED_COLS = 6;
export const BED_ROWS = 3;

/** The playable garden area, inside the HUD margin. */
export const PLOT = {
  x: 96,
  y: 128,
  width: 1088,
  height: 480,
};

export const BED = {
  width: 176,
  height: 140,
  gapX: 16,
  gapY: 20,
};

/** Starting wealth: enough to plant a little and feel the first harvest. */
export const START_GOLD = 40;
export const START_SEEDS = 6;
export const START_WATER = 12;

/** A full watering can refills the soil of one bed to this moisture. */
export const WATER_PER_CAN = 100;

/** Soil moisture a bed keeps overnight, as a fraction: water carries between days. */
export const OVERNIGHT_MOISTURE = 0.72;

/** Moisture a bed loses per in-game day when it is not watered. */
export const DAILY_DRAIN = 26;

/** Growth a crop gains per day while its bed is moist enough. */
export const GROWTH_PER_DAY = 1;

/** A crop needs this much moisture to keep growing. */
export const GROWTH_MOISTURE = 22;

/** Crops pay off on different schedules: quick greens, then roots, then the long keepers. */
export const CROPS = [
  {
    id: 'radish',
    name: 'Radish',
    seedCost: 2,
    seedTime: 3,
    sellPrice: 9,
    colour: '#d94f4f',
    leaf: '#6fae4f',
  },
  {
    id: 'lettuce',
    name: 'Lettuce',
    seedCost: 3,
    seedTime: 5,
    sellPrice: 14,
    colour: '#8fce6a',
    leaf: '#4f8f3f',
  },
  {
    id: 'carrot',
    name: 'Carrot',
    seedCost: 4,
    seedTime: 7,
    sellPrice: 22,
    colour: '#e08a2f',
    leaf: '#5f9a3f',
  },
  {
    id: 'pumpkin',
    name: 'Pumpkin',
    seedCost: 7,
    seedTime: 11,
    sellPrice: 40,
    colour: '#e2762f',
    leaf: '#4f7a35',
  },
];

export const STAGES = 5;

/** Five named stages: seed, sprout, leaf, flower, mature. */
export const STAGE_NAMES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];

export const FONT = '14px "Segoe UI", system-ui, sans-serif';

export const PALETTE = {
  sky: '#8fb6c9',
  soil: '#5a3b28',
  soilWet: '#3a2418',
  bed: '#8a6a4a',
  bedEdge: '#6a4f34',
  grass: '#6f9a5a',
  panel: '#f4ead6',
  panelEdge: '#c9b48c',
  ink: '#3a2c1c',
  gold: '#c9a227',
  water: '#3f7fae',
  text: '#f4ead6',
};
