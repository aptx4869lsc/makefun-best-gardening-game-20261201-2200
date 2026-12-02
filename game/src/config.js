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
export const PLOT = { x: 160, y: 120 };

export const STAGES = 5;
export const STAGE_SEED = 0;
export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;
export const STAGE_NAMES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];

export const GROWTH_PER_DAY = 1;
export const GROWTH_MOISTURE = 0.35;
export const OVERNIGHT_MOISTURE = 0.12;
export const DAILY_DRAIN = 0.08;

export const CROPS = {
  carrot: { name: 'Carrot', days: 4, price: 6, color: '#e08a3c' },
  lettuce: { name: 'Lettuce', days: 3, price: 4, color: '#7fbf6a' },
  tomato: { name: 'Tomato', days: 5, price: 9, color: '#d94f4f' },
  pumpkin: { name: 'Pumpkin', days: 7, price: 14, color: '#e6a23c' },
};

export const START_GOLD = 20;
export const START_SEEDS = 6;
export const START_WATER = 10;

export const FONT = '16px system-ui, sans-serif';
export const PALETTE = {
  soil: '#5a4634',
  soilWet: '#3d2f24',
  bed: '#6b5642',
  bedEdge: '#4a3a2c',
  grass: '#3f5d3a',
  sky: '#8fb7c9',
  text: '#f2ead9',
  panel: '#1f2a24',
  accent: '#e0b34a',
};
