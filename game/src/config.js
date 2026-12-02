// Every tuning number and colour in one place. The garden is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const SEASON_DAYS = 6;
export const DAYS_PER_SEASON = SEASON_DAYS * 4;

/** Beds are laid out on a 4x2 grid in the field's lower two thirds. */
export const BEDS = [];
for (let row = 0; row < 2; row += 1) {
  for (let col = 0; col < 4; col += 1) {
    BEDS.push({
      x: 120 + col * 270,
      y: 300 + row * 170,
      w: 240,
      h: 140,
    });
  }
}

/**
 * Crops: each one pays on its own schedule. days is the number of in-game days from sprout to
 * mature; gold is what a mature harvest sells for; water is how much moisture a watering can
 * adds; seedCost is what a seed packet costs at the shop.
 */
export const CROPS = [
  { id: 'radish', name: 'Radish', days: 3, gold: 8, water: 0.35, seedCost: 2, colour: '#e2725b' },
  { id: 'lettuce', name: 'Lettuce', days: 5, gold: 14, water: 0.45, seedCost: 3, colour: '#8fbf6f' },
  { id: 'tomato', name: 'Tomato', days: 8, gold: 26, water: 0.55, seedCost: 5, colour: '#d94f4f' },
  { id: 'pumpkin', name: 'Pumpkin', days: 12, gold: 48, water: 0.7, seedCost: 9, colour: '#e39b3c' },
];

export const START_GOLD = 20;
export const START_SEEDS = { radish: 4, lettuce: 3, tomato: 2, pumpkin: 1 };
export const START_WATER = 3;
export const WATER_PER_CAN = 1;
export const SOIL_DRY = 0.25;
export const SOIL_WET = 1;

export const FONT = '16px "Trebuchet MS", Verdana, sans-serif';

export const PALETTE = {
  sky: '#a8c8d8',
  skyLow: '#d8e6dc',
  soil: '#6b4a33',
  soilWet: '#3d2a1d',
  bed: '#8a6a4a',
  bedEdge: '#5f4630',
  leaf: '#5d8f4a',
  leafDark: '#3f6b33',
  flower: '#e6d9a8',
  ui: '#f4efe4',
  uiDark: '#2e2620',
  accent: '#c2703c',
  text: '#2b2118',
};
