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
export const BED_ROWS = 3;
export const BED = { cols: BED_COLS, rows: BED_ROWS };

export const PLOT = { x: 96, y: 132, w: 1088, h: 456 };
export const CELL_W = PLOT.w / BED_COLS;
export const CELL_H = PLOT.h / BED_ROWS;

export const STAGES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];
export const STAGE_NAMES = { seed: 'Seed', sprout: 'Sprout', leaf: 'Leaf', flower: 'Flower', mature: 'Ready' };
export const STAGE_SECONDS = { seed: 6, sprout: 10, leaf: 14, flower: 18, mature: 999 };
export const STAGE_FLOWER = 3;
export const STAGE_LEAF = 2;
export const STAGE_MATURE = 4;
export const STAGE_SEED = 0;
export const STAGE_SPROUT = 1;

export const GROWTH_PER_DAY = 1;
export const GROWTH_MOISTURE = 0.45;
export const DAILY_DRAIN = 0.18;
export const OVERNIGHT_MOISTURE = 0.12;

export const START_GOLD = 40;
export const START_SEEDS = 12;
export const START_WATER = 18;
export const WATER_PER_CAN = 3;
export const WATER_RECHARGE = 6;

export const CROPS = {
  carrot: { name: 'Carrot', seedCost: 1, sell: 4, days: 3, colour: '#e08a2c', leaf: '#5f8f3a' },
  bean: { name: 'Bean', seedCost: 2, sell: 9, days: 5, colour: '#7fae4e', leaf: '#4c7a33' },
  pumpkin: { name: 'Pumpkin', seedCost: 3, sell: 16, days: 8, colour: '#d9692b', leaf: '#4f7d34' },
  wheat: { name: 'Wheat', seedCost: 1, sell: 3, days: 2, colour: '#d8c07a', leaf: '#9aa455' },
};

export const PALETTE = {
  sky: '#cfe3d2',
  soil: '#6b4a33',
  soilWet: '#3f2a1d',
  bed: '#8a5a3b',
  bedEdge: '#5d3b26',
  grass: '#7ba05b',
  text: '#22301f',
  panel: '#f4ead2',
  panelEdge: '#c9b98f',
  accent: '#c2703c',
  water: '#4f8fb0',
  gold: '#b8862f',
};

export const FONT = '16px "Trebuchet MS", "Segoe UI", sans-serif';
