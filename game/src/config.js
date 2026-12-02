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
export const BED_ROWS = 5;
export const BED = 96;
export const PLOT = 104;

export const START_GOLD = 40;
export const START_SEEDS = 12;
export const START_WATER = 20;

export const DAILY_DRAIN = 0.06;
export const OVERNIGHT_MOISTURE = 0.5;
export const GROWTH_MOISTURE = 0.25;
export const GROWTH_PER_DAY = 0.2;

export const STAGES = 5;
export const STAGE_SEED = 0;
export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;
export const STAGE_NAMES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];

export const CROPS = {
  carrot:  { seedCost: 1, waterNeed: 0.3, growDays: 5,  sell: 6,  color: '#e08a2b' },
  lettuce: { seedCost: 2, waterNeed: 0.45, growDays: 7,  sell: 12, color: '#7fbf5f' },
  tomato:  { seedCost: 3, waterNeed: 0.6, growDays: 9,  sell: 20, color: '#c94b4b' },
  pumpkin: { seedCost: 5, waterNeed: 0.75, growDays: 12, sell: 40, color: '#d98b2f' },
};

export const FONT = '16px system-ui, sans-serif';
export const PALETTE = {
  sky: '#1d2a24', soil: '#4a3527', soilWet: '#33241b',
  bed: '#6b4f33', bedHi: '#8a6a45', text: '#e8e2d4', accent: '#f2c14e',
};
