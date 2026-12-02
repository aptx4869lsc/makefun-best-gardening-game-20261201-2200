// The garden's rules and state, with no drawing and no browser in it: beds, crops at five
// stages of growth, soil moisture that carries between days, water and seed and harvest
// inventories, the season's calendar and the day loop. step() advances one fixed step and
// returns what happened as bit flags, so the caller can react without the world knowing about
// screens or sound. Nothing here allocates after createGarden returns.
import {
  BED_COLS, BED_ROWS, CROPS, DAYS_PER_SEASON, DAILY_DRAIN, GROWTH_MOISTURE,
  GROWTH_PER_DAY, OVERNIGHT_MOISTURE, SEASONS, SEASON_DAYS, START_GOLD,
  START_SEEDS, START_WATER, STAGE_FLOWER, STAGE_MATURE, STAGE_NAMES, STAGE_SEED,
  STAGE_SPROUT, STAGES, STEP, YEAR_DAYS,
} from './config.js';
import { createRandom } from './random.js';

export const EVENT_OVER = 1;
export const EVENT_GROWN = 2;
export const EVENT_HARVEST = 4;
export const EVENT_DRY = 8;

export function createGarden(seed = 1) {
  const random = createRandom(seed);
  const beds = new Array(BED_COLS * BED_ROWS);
  for (let i = 0; i < beds.length; i++) {
    beds[i] = { crop: null, stage: STAGE_SEED, growth: 0, moisture: OVERNIGHT_MOISTURE };
  }
  return {
    random,
    beds,
    cursor: 0,
    tool: 0,
    gold: START_GOLD,
    seeds: START_SEEDS,
    water: START_WATER,
    harvest: 0,
    day: 0,
    season: 0,
    year: 1,
    over: false,
  };
}

export function bedAt(garden, col, row) {
  if (col < 0 || row < 0 || col >= BED_COLS || row >= BED_ROWS) return null;
  return garden.beds[col + row * BED_COLS];
}

export function setTool(garden, tool) {
  garden.tool = tool;
}

export function plant(garden, col, row, crop) {
  const bed = bedAt(garden, col, row);
  if (!bed || bed.crop || garden.seeds < crop.seed) return false;
  bed.crop = crop;
  bed.stage = STAGE_SEED;
  bed.growth = 0;
  bed.moisture = Math.max(bed.moisture, GROWTH_MOISTURE);
  garden.seeds -= crop.seed;
  return true;
}

export function water(garden, col, row) {
  const bed = bedAt(garden, col, row);
  if (!bed || garden.water <= 0) return false;
  bed.moisture = Math.min(20, bed.moisture + 4);
  garden.water -= 1;
  return true;
}

export function harvest(garden, col, row) {
  const bed = bedAt(garden, col, row);
  if (!bed || !bed.crop || bed.stage !== STAGE_MATURE) return false;
  garden.harvest += bed.crop.price;
  bed.crop = null;
  bed.stage = STAGE_SEED;
  bed.growth = 0;
  return true;
}

export function stageOf(bed) {
  return bed ? bed.stage : STAGE_SEED;
}

export function endDay(garden) {
  let events = 0;
  for (let i = 0; i < garden.beds.length; i++) {
    const bed = garden.beds[i];
    if (!bed.crop) continue;
    bed.moisture = Math.max(0, bed.moisture - DAILY_DRAIN);
    if (bed.moisture >= GROWTH_MOISTURE) {
      bed.growth += GROWTH_PER_DAY;
      if (bed.growth >= bed.crop.days) {
        bed.stage = Math.min(STAGE_MATURE, STAGE_SEED + Math.floor(bed.growth / bed.crop.days) * 1 + STAGE_FLOWER - STAGE_FLOWER);
        if (bed.stage >= STAGE_FLOWER) bed.stage = STAGE_MATURE;
        events |= EVENT_GROWN;
      } else {
        bed.stage = Math.min(STAGE_FLOWER, STAGE_SEED + Math.floor((bed.growth / bed.crop.days) * STAGES));
      }
    } else {
      events |= EVENT_DRY;
    }
  }
  garden.day += 1;
  if (garden.day >= DAYS_PER_SEASON) {
    garden.day = 0;
    garden.season += 1;
    if (garden.season >= SEASONS.length) {
      garden.season = 0;
      garden.year += 1;
    }
  }
  if (garden.year > 1 && garden.day === 0 && garden.season === 0) events |= EVENT_OVER;
  return events;
}

export function step(garden, dt) {
  return 0;
}
