// Every tuning number and colour in one place. The garden is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const SEASON_DAYS = 6;
export const DAYS_PER_SEASON = SEASON_DAYS * 4;

export const BEDS = [
  { id: 'b1', x: 96, y: 208, w: 288, h: 96 },
  { id: 'b2', x: 496, y: 208, w: 288, h: 96 },
  { id: 'b3', x: 896, y: 208, w: 288, h: 96 },
  { id: 'b4', x: 96, y: 360, w: 288, h: 96 },
  { id: 'b5', x: 496, y: 360, w: 288, h: 96 },
  { id: 'b6', x: 896, y: 360, w: 288, h: 96 },
];

export const CROPS = {
  carrot: { name: 'Carrot', seedCost: 2, growDays: 3, waterNeed: 1, sell: 6, colour: '#e08a2b' },
  bean: { name: 'Bean', seedCost: 3, growDays: 4, waterNeed: 1, sell: 10, colour: '#6fbf73' },
  pumpkin: { name: 'Pumpkin', seedCost: 5, growDays: 6, waterNeed: 2, sell: 20, colour: '#e2a63a' },
};

export const SELL_PRICES = { carrot: 6, bean: 10, pumpkin: 20 };

export const START_SEEDS = { carrot: 6, bean: 4, pumpkin: 2 };
export const START_GOLD = 24;
export const WATER_PER_CAN = 4;

export const PALETTE = {
  sky: '#a8c6df',
  soil: '#5b3b28',
  soilWet: '#3a2418',
  bed: '#7a5236',
  leaf: '#4f8f4a',
  leafDark: '#35632f',
  text: '#f4efe2',
  panel: '#20261f',
  panelLine: '#3c463a',
  gold: '#e8c15a',
  water: '#5aa9d6',
};

export const FONT = '16px "Trebuchet MS", sans-serif';
