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

export const EVENT_GROWN = 1;
export const EVENT_HARVEST = 2;
export const EVENT_OVER = 4;

export function stageOf(age) {
  if (age >= STAGES) return STAGE_MATURE;
  return age;
}

export function createGarden(seed) {
  const random = createRandom(seed);
  const beds = new Array(BED_COLS * BED_ROWS);
  for (let i = 0; i < beds.length; i++) {
    beds[i] = { crop: -1, age: 0, moisture: OVERNIGHT_MOISTURE };
  }
  return {
    random,
    beds,
    cursor: 0,
    tool: 0,
    gold: START_GOLD,
    seeds: START_SEEDS,
    water: START_WATER,
    day: 0,
    year: 1,
    season: 0,
    screen: 'title',
    events: 0,
    harvested: 0,
  };
}

export function bedAt(garden, col, row) {
  return garden.beds[col + row * BED_COLS];
}

export function setTool(garden, tool) {
  garden.tool = tool;
}

export function plant(garden, col, row) {
  const bed = bedAt(garden, col, row);
  if (bed.crop >= 0 || garden.seeds <= 0) return false;
  const crop = Math.floor(garden.random() * CROPS.length);
  bed.crop = crop;
  bed.age = 0;
  bed.moisture = Math.max(bed.moisture, OVERNIGHT_MOISTURE);
  garden.seeds -= 1;
  return true;
}

export function water(garden, col, row) {
  const bed = bedAt(garden, col, row);
  if (garden.water <= 0) return false;
  bed.moisture = Math.min(1, bed.moisture + 0.5);
  garden.water -= 1;
  return true;
}

export function harvest(garden, col, row) {
  const bed = bedAt(garden, col, row);
  if (bed.crop < 0 || stageOf(bed.age) < STAGE_MATURE) return false;
  garden.gold += CROPS[bed.crop].price;
  garden.harvested += 1;
  bed.crop = -1;
  bed.age = 0;
  bed.moisture = Math.max(bed.moisture, OVERNIGHT_MOISTURE);
  return true;
}

export function endDay(garden) {
  garden.day += 1;
  if (garden.day >= DAYS_PER_SEASON) {
    garden.day = 0;
    garden.season += 1;
    if (garden.season >= SEASONS.length) {
      garden.season = 0;
      garden.year += 1;
    }
  }
  garden.events = 0;
  for (let i = 0; i < garden.beds.length; i++) {
    const bed = garden.beds[i];
    if (bed.crop < 0) continue;
    bed.moisture = Math.max(0, bed.moisture - DAILY_DRAIN);
    if (bed.moisture >= GROWTH_MOISTURE) {
      bed.age += GROWTH_PER_DAY;
      if (stageOf(bed.age) === STAGE_MATURE) garden.events |= EVENT_GROWN;
    }
  }
  garden.water = Math.min(garden.water + 2, 20);
  if (garden.year > YEAR_DAYS / DAYS_PER_SEASON) garden.events |= EVENT_OVER;
  return garden.events;
}

export function step(garden) {
  garden.events = 0;
  return garden.events;
}
