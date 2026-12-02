// Every tuning number and colour in one place. The garden is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const SEASON_DAYS = 6;
export const DAYS_PER_SEASON = SEASON_DAYS * 4;
export const YEAR_DAYS = SEASON_DAYS * 4 * 4;

/** The beds: a grid of plantable squares the player walks between with the cursor. */
export const BED_COLS = 6;
export const BED_ROWS = 3;
export const BED = 150;
export const BED_GAP = 18;
export const BED_X = 96;
export const BED_Y = 150;

export const PLOT = { x: BED_X, y: BED_Y, w: BED_COLS * BED + (BED_COLS - 1) * BED_GAP, h: BED_ROWS * BED + (BED_ROWS - 1) * BED_GAP };

export const STAGES = ['seed', 'sprout', 'leaf', 'flower', 'mature'];
export const STAGE_NAMES = ['Seed', 'Sprout', 'Leaf', 'Flower', 'Mature'];
export const STAGE_SEED = 0;
export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;

/** Growth per day while the bed is moist enough, and the moisture a bed needs to keep growing. */
export const GROWTH_PER_DAY = 1;
export const GROWTH_MOISTURE = 0.35;

/** Moisture a watering can adds, how fast a bed dries overnight, and what a bed keeps overnight. */
export const WATER_PER_CAN = 0.6;
export const DAILY_DRAIN = 0.25;
export const OVERNIGHT_MOISTURE = 0.5;

export const START_GOLD = 40;
export const START_SEEDS = 12;
export const START_WATER = 8;

export const SELL_PRICE = 6;
export const SELL_AMOUNT = 5;

export const CROPS = {
  carrot: { name: 'Carrot', seed: 1, days: 4, color: '#e08a2b', leaf: '#5f9e3f' },
  bean: { name: 'Bean', seed: 2, days: 6, color: '#8fbf5a', leaf: '#3f7a34' },
  pumpkin: { name: 'Pumpkin', seed: 3, days: 9, color: '#d9732c', leaf: '#4c7a35' },
};

export const FONT = '16px "Trebuchet MS", "Segoe UI", sans-serif';
export const PALETTE = {
  sky: '#cfe3d2',
  soil: '#6b4a33',
  soilDark: '#4a3122',
  bed: '#8a6a4a',
  bedDark: '#5f4630',
  text: '#22301f',
  panel: '#f4ecd8',
  panelDark: '#d9cba8',
  accent: '#c96f3b',
  water: '#4f8fb5',
  gold: '#c9a227',
};
