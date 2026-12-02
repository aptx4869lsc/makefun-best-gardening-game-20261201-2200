// Every tuning number and colour in one place. The garden is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const SEASON_DAYS = 6;
export const DAYS_PER_SEASON = SEASON_DAYS * 4;
export const YEAR_DAYS = SEASON_DAYS * 4 * 4;

export const BED_COLS = 6;
export const BED_ROWS = 4;
export const BED = 96;
export const PLOT = 118;

export const START_GOLD = 40;
export const START_SEEDS = 12;
export const START_WATER = 20;

export const DAILY_DRAIN = 2;
export const OVERNIGHT_MOISTURE = 3;
export const GROWTH_MOISTURE = 4;
export const GROWTH_PER_DAY = 1;

export const STAGES = 5;
export const STAGE_SEED = 0;
export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;
export const STAGE_NAMES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];

export const CROPS = {
  carrot: { seed: 1, water: 2, days: 6, price: 8, colour: '#e08a2b' },
  cabbage: { seed: 2, water: 3, days: 9, price: 14, colour: '#7fbf5f' },
  wheat: { seed: 1, water: 1, days: 5, price: 5, colour: '#d8c27a' },
  pumpkin: { seed: 3, water: 4, days: 12, price: 24, colour: '#d97a2b' },
};

export const FONT = '16px monospace';

export const PALETTE = {
  sky: '#1d2a22',
  soil: '#4a3526',
  soilWet: '#33251a',
  bed: '#6b4a2f',
  bedEdge: '#8a6440',
  grass: '#2f4a33',
  text: '#e8e2d0',
  panel: '#10160f',
  gold: '#e5c46a',
};
