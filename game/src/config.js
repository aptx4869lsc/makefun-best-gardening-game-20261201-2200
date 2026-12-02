// Every tuning number and colour in one place. The garden is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const SEASON_DAYS = 6;
export const DAYS_PER_SEASON = SEASON_DAYS * 4;

export const START_GOLD = 40;
export const START_SEEDS = 12;
export const START_WATER = 6;
export const WATER_PER_CAN = 3;
export const CAN_PRICE = 4;
export const SELL_PRICE = 2;

export const BEDS = [
  { x: 96, y: 168, w: 208, h: 128 },
  { x: 336, y: 168, w: 208, h: 128 },
  { x: 576, y: 168, w: 208, h: 128 },
  { x: 816, y: 168, w: 208, h: 128 },
  { x: 96, y: 336, w: 208, h: 128 },
  { x: 336, y: 336, w: 208, h: 128 },
  { x: 576, y: 336, w: 208, h: 128 },
  { x: 816, y: 336, w: 208, h: 128 },
];

export const CROPS = [
  { id: 'turnip', name: 'Turnip', seedCost: 1, growDays: 3, waterNeed: 1, basePrice: 3, colour: '#c9a227' },
  { id: 'bean', name: 'Bean', seedCost: 2, growDays: 5, waterNeed: 2, basePrice: 7, colour: '#7fae4a' },
  { id: 'melon', name: 'Melon', seedCost: 4, growDays: 8, waterNeed: 3, basePrice: 14, colour: '#d97b4a' },
];

export const STAGES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];
export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;

export const PALETTE = {
  sky: '#8fb3a4',
  soil: '#5a4634',
  soilWet: '#3d2f23',
  bed: '#8a6a4a',
  bedEdge: '#6b5138',
  leaf: '#5f8f3c',
  leafDark: '#3f6b28',
  flower: '#e0b64a',
  accent: '#d97b4a',
  ink: '#22302a',
  paper: '#f3ead7',
  panel: '#2c3a33',
  panelEdge: '#42584c',
  water: '#4a90c4',
  gold: '#e0b64a',
};

export const FONT = '16px "Trebuchet MS", "Segoe UI", sans-serif';
