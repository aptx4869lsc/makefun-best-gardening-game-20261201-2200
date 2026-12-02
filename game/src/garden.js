// The garden's rules and state, with no drawing and no browser in it: beds, crops at five
// stages of growth, soil moisture that carries between days, water and seed and harvest
// inventories, the season's calendar and the day loop. step() advances one fixed step and
// returns what happened as bit flags, so the caller can react without the world knowing about
// screens or sound. Nothing here allocates after createGarden returns.
import {
  BED_COLS, BED_ROWS, CROPS, DAILY_DRAIN, GROWTH_MOISTURE, GROWTH_PER_DAY,
  OVERNIGHT_MOISTURE, SEASONS, SEASON_DAYS, START_GOLD, START_SEEDS, START_WATER,
  STAGE_FLOWER, STAGE_MATURE, STAGE_NAMES, STAGE_SEED, STAGE_SPROUT, STAGES, STEP,
} from './config.js';
import { createRandom } from './random.js';

export const EVENT_GROWN = 1;
export const EVENT_HARVEST = 2;
export const EVENT_OVER = 4;

export function stageOf(growth) {
  if (growth >= 1) return STAGE_MATURE;
  if (growth >= 0.75) return STAGE_FLOWER;
  if (growth >= 0.5) return STAGE_LEAF;
  if (growth >= 0.25) return STAGE_SPROUT;
  return STAGE_SEED;
}

export function createGarden(seed) {
  const random = createRandom(seed);
  const beds = new Array(BED_COLS * BED_ROWS);
  for (let i = 0; i < beds.length; i++) {
    beds[i] = { crop: null, growth: 0, moisture: 0.4 + random() * 0.2 };
  }
  return {
    beds,
    day: 0,
    gold: START_GOLD,
    seeds: START_SEEDS,
    water: START_WATER,
    tool: 0,
    cursor: 0,
    harvested: 0,
    random,
  };
}

export function setTool(garden, tool) {
  garden.tool = tool;
}

export function plant(garden, index, crop) {
  const bed = garden.beds[index];
  if (!bed || bed.crop || garden.seeds < CROPS[crop].seedCost) return false;
  garden.seeds -= CROPS[crop].seedCost;
  bed.crop = crop;
  bed.growth = 0;
  return true;
}

export function water(garden, index) {
  const bed = garden.beds[index];
  if (!bed || garden.water <= 0) return false;
  garden.water -= 1;
  bed.moisture = Math.min(1, bed.moisture + 0.35);
  return true;
}

export function harvest(garden, index) {
  const bed = garden.beds[index];
  if (!bed || stageOf(bed.growth) !== STAGE_MATURE) return 0;
  const value = CROPS[bed.crop].sell;
  bed.crop = null;
  bed.growth = 0;
  garden.harvested += 1;
  return value;
}

export function endDay(garden) {
  let events = 0;
  for (let i = 0; i < garden.beds.length; i++) {
    const bed = garden.beds[i];
    if (bed.crop) {
      if (bed.moisture >= GROWTH_MOISTURE) {
        bed.growth = Math.min(1, bed.growth + GROWTH_PER_DAY);
        if (stageOf(bed.growth) === STAGE_MATURE) events |= EVENT_GROWN;
      }
      bed.moisture = Math.max(0, bed.moisture - DAILY_DRAIN);
    } else {
      bed.moisture = Math.max(0, bed.moisture - DAILY_DRAIN * 0.5);
    }
  }
  garden.day += 1;
  garden.water = Math.min(40, garden.water + OVERNIGHT_MOISTURE * 4);
  if (garden.day >= SEASON_DAYS * 4 * 4) events |= EVENT_OVER;
  return events;
}

export function step(garden) {
  return endDay(garden);
}
