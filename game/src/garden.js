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

export function stageOf(growth) {
  if (growth >= STAGES.length - 1) return STAGES.length - 1;
  return Math.max(0, Math.min(STAGES.length - 2, Math.floor(growth)));
}

export function createGarden(seed) {
  const random = createRandom(seed);
  const beds = new Array(BED_COLS * BED_ROWS);
  for (let i = 0; i < beds.length; i += 1) {
    beds[i] = { crop: null, growth: 0, moisture: 0.5 + random() * 0.3 };
  }
  return {
    beds,
    day: 0,
    season: 0,
    gold: START_GOLD,
    seeds: START_SEEDS,
    water: START_WATER,
    harvest: { carrot: 0, lettuce: 0, tomato: 0, pumpkin: 0 },
    random,
  };
}

export function bedAt(garden, col, row) {
  if (col < 0 || row < 0 || col >= BED_COLS || row >= BED_ROWS) return null;
  return garden.beds[col + row * BED_COLS];
}

export function plant(garden, bed, crop) {
  if (!bed || bed.crop || !CROPS[crop] || garden.seeds < CROPS[crop].seedCost) return false;
  garden.seeds -= CROPS[crop].seedCost;
  bed.crop = crop;
  bed.growth = 0;
  return true;
}

export function water(garden, bed) {
  if (!bed || garden.water <= 0) return false;
  garden.water -= 1;
  bed.moisture = Math.min(1, bed.moisture + 0.45);
  return true;
}

export function harvest(garden, bed) {
  if (!bed || !bed.crop || stageOf(bed.growth) < STAGES.length - 1) return false;
  const crop = bed.crop;
  garden.harvest[crop] += 1;
  bed.crop = null;
  bed.growth = 0;
  return true;
}

export function setTool() {}

export function endDay(garden) {
  let events = 0;
  for (let i = 0; i < garden.beds.length; i += 1) {
    const bed = garden.beds[i];
    if (!bed.crop) continue;
    if (bed.moisture > GROWTH_MOISTURE) {
      bed.growth = Math.min(STAGES.length - 1, bed.growth + GROWTH_PER_DAY);
      if (stageOf(bed.growth) === STAGES.length - 1) events |= EVENT_GROWN;
    }
    bed.moisture = Math.max(0, bed.moisture - DAILY_DRAIN);
  }
  garden.day += 1;
  if (garden.day % SEASON_DAYS === 0) garden.season = (garden.season + 1) % SEASONS.length;
  garden.water = Math.min(40, garden.water + 3);
  if (garden.day >= YEAR_DAYS) events |= EVENT_OVER;
  return events;
}
