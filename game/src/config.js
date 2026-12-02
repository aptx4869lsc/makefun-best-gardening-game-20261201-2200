// Every tuning number and colour in one place. The garden is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const SEASON_DAYS = 6;
export const DAYS_PER_SEASON = SEASON_DAYS * 4;
export const YEAR_DAYS = SEASON_DAYS * 4 * 4;

/** The plot grid: 8 columns by 5 rows of beds, laid out inside FIELD with a margin. */
export const BED_COLS = 8;
export const BED_ROWS = 5;
export const PLOT = { margin: 64, gap: 16 };
export const BED = { w: 120, h: 88 };

/** Crops: how many days each needs to mature, what a harvest sells for, and their colours. */
export const CROPS = [
  { id: 'carrot', days: 4, price: 12, colour: '#e08a2b' },
  { id: 'leek', days: 5, price: 18, colour: '#6fae4a' },
  { id: 'pumpkin', days: 7, price: 30, colour: '#d9692f' },
  { id: 'kale', days: 6, price: 24, colour: '#4f8f5a' },
];

export const STAGES = 5;
export const STAGE_NAMES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];
export const STAGE_SEED = 0;
export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;

/** Growth: a crop advances one stage per GROWTH_PER_DAY days while its bed is moist enough. */
export const GROWTH_PER_DAY = 1;
export const GROWTH_MOISTURE = 0.35;
export const OVERNIGHT_MOISTURE = 0.55;
export const DAILY_DRAIN = 0.18;

export const START_GOLD = 40;
export const START_SEEDS = 8;
export const START_WATER = 12;

export const FONT = '16px ui-monospace, monospace';
export const PALETTE = {
  soil: '#3a2c22',
  soilWet: '#241a13',
  bed: '#5a4634',
  bedEdge: '#6f5844',
  grass: '#22301f',
  sky: '#1b2a20',
  ink: '#e8e2d2',
  dim: '#9aa08f',
  accent: '#d9b45b',
  water: '#5b8fb0',
  seed: '#c9a227',
};
