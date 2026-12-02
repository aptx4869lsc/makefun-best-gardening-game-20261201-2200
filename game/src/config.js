// Every tuning number and colour in one place. The garden is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const SEASON_DAYS = 6;
export const DAYS_PER_SEASON = SEASON_DAYS * 4;
export const YEAR_DAYS = SEASON_DAYS * 4 * 4;

export const BED_COLS = 8;
export const BED_ROWS = 4;
export const PLOT = { cols: BED_COLS, rows: BED_ROWS };

export const BED = { gap: 14, pad: 40 };
export const BED_W = (FIELD.width - BED.pad * 2 - BED.gap * (BED_COLS - 1)) / BED_COLS;
export const BED_H = (FIELD.height - BED.pad * 2 - BED.gap * (BED_ROWS - 1)) / BED_ROWS;

export const STAGES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];
export const STAGE_NAMES = ['Seed', 'Sprout', 'Leaf', 'Flower', 'Mature'];
export const STAGE_SEED = 0;
export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;

export const GROWTH_PER_DAY = 1;
export const GROWTH_MOISTURE = 0.5;
export const OVERNIGHT_MOISTURE = 0.35;
export const DAILY_DRAIN = 0.2;

export const START_GOLD = 40;
export const START_SEEDS = 12;
export const START_WATER = 20;

export const CROPS = {
  carrot: { name: 'Carrot', days: 4, price: 6, seedCost: 1, color: '#e08a3c' },
  lettuce: { name: 'Lettuce', days: 3, price: 4, seedCost: 1, color: '#7fbf6a' },
  tomato: { name: 'Tomato', days: 5, price: 9, seedCost: 2, color: '#c94f4f' },
  pumpkin: { name: 'Pumpkin', days: 7, price: 14, seedCost: 3, color: '#d98a2b' },
};

export const FONT = '16px ui-monospace, monospace';
export const PALETTE = {
  backdrop: '#141a17',
  soil: '#4a3b2c',
  soilWet: '#33261b',
  bed: '#2c2318',
  bedEdge: '#5c4a34',
  leaf: '#4f8f4a',
  sprout: '#8fbf6a',
  flower: '#e6d06a',
  hud: '#e8e2d2',
  hudDim: '#9a9382',
  accent: '#e0a83c',
};
