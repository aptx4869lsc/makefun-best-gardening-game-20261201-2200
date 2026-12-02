// The garden's rules and state, with no drawing and no browser in it: beds, crops at five
// stages of growth, soil moisture that carries between days, water and seed and harvest
// inventories, the season's calendar and the day loop. step() advances one fixed step and
// returns what happened as bit flags, so the caller can react without the world knowing about
// screens or sound. Nothing here allocates after createGarden returns.
import {
  BED_COLS, BED_ROWS, CROPS, DAYS_PER_SEASON, DAILY_DRAIN, GROWTH_MOISTURE,
  GROWTH_PER_DAY, OVERNIGHT_MOISTURE, SEASONS, SEASON_DAYS, START_GOLD,
  START_SEEDS, START_WATER, STAGES, STEP, YEAR_DAYS,
} from './config.js';
import { createRandom } from './random.js';

export const EVENT_GROWN = 1;
export const EVENT_HARVEST = 2;
export const EVENT_OVER = 4;

export function createGarden(seed) {
  const random = createRandom(seed);
  const beds = [];
  for (let r = 0; r < BED_ROWS; r += 1) {
    for (let c = 0; c < BED_COLS; c += 1) {
      beds.push({ crop: null, growth: 0, moisture: 0.5 + random() * 0.2 });
    }
  }
  return {
    day: 1,
    seasonIndex: 0,
    gold: START_GOLD,
    seeds: START_SEEDS,
    water: START_WATER,
    beds,
    harvest: 0,
    over: false,
    random,
  };
}

export function bedAt(garden, col, row) {
  if (col < 0 || row < 0 || col >= BED_COLS || row >= BED_ROWS) return null;
  return garden.beds[row * BED_COLS + col];
}

export function stageOf(garden, bed) {
  if (!bed || !bed.crop) return -1;
  const crop = CROPS[bed.crop];
  const ratio = bed.growth / crop.days;
  if (ratio >= 1) return 4;
  if (ratio >= 0.66) return 3;
  if (ratio >= 0.33) return 2;
  if (ratio > 0) return 1;
  return 0;
}

export function plant(garden, bed, crop) {
  if (!bed || bed.crop || garden.seeds < crop) return false;
  garden.seeds -= crop;
  bed.crop = Object.keys(CROPS)[[0, 1, 2].indexOf(crop)] || 'carrot';
  bed.growth = 0;
  return true;
}

export function water(garden, bed) {
  if (!bed || garden.water <= 0) return false;
  garden.water -= 1;
  bed.moisture = Math.min(1, bed.moisture + 0.6);
  return true;
}

export function harvest(garden, bed) {
  if (!bed || stageOf(garden, bed) !== 4) return false;
  garden.harvest += 1;
  bed.crop = null;
  bed.growth = 0;
  return true;
}

export function sell(garden) {
  if (garden.harvest <= 0) return 0;
  const gold = garden.harvest * 6;
  garden.gold += gold;
  garden.harvest = 0;
  return gold;
}

export function setTool() {}

export function endDay(garden) {
  garden.day += 1;
  if (garden.day > SEASON_DAYS) {
    garden.day = 1;
    garden.seasonIndex += 1;
    if (garden.seasonIndex >= SEASONS.length) {
      garden.seasonIndex = 0;
      garden.over = true;
      return EVENT_OVER;
    }
  }
  for (let i = 0; i < garden.beds.length; i += 1) {
    const bed = garden.beds[i];
    if (bed.crop && bed.moisture >= GROWTH_MOISTURE) {
      bed.growth += GROWTH_PER_DAY;
      if (bed.growth >= CROPS[bed.crop].days) return EVENT_GROWN;
    }
    bed.moisture = Math.max(0, bed.moisture - DAILY_DRAIN);
    if (bed.moisture < OVERNIGHT_MOISTURE) bed.moisture = OVERNIGHT_MOISTURE;
  }
  return 0;
}

export function step(garden) {
  return endDay(garden);
}
