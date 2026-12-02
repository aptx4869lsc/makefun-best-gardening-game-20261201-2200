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

export const STAGE_SEED = 0;
export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;

/** One bed: soil, its crop, and how far the crop has grown. */
function createBed(col, row) {
  return {
    col,
    row,
    crop: null,
    growth: 0,
    moisture: 0,
  };
}

export function createGarden(seed) {
  const random = createRandom(seed);
  const beds = [];
  for (let row = 0; row < BED_ROWS; row += 1) {
    for (let col = 0; col < BED_COLS; col += 1) {
      beds.push(createBed(col, row));
    }
  }
  return {
    beds,
    day: 1,
    seasonIndex: 0,
    gold: START_GOLD,
    seeds: START_SEEDS,
    water: START_WATER,
    harvested: 0,
    score: 0,
    over: false,
    random,
  };
}

export function bedAt(garden, col, row) {
  if (col < 0 || col >= BED_COLS || row < 0 || row >= BED_ROWS) return null;
  return garden.beds[row * BED_COLS + col];
}

/** Plant the cursor bed's crop if the player can afford its seed. */
export function plant(garden, bed, cropId) {
  if (garden.over || bed.crop) return false;
  const crop = CROPS.find((entry) => entry.id === cropId);
  if (!crop || garden.seeds < crop.seedCost) return false;
  bed.crop = crop.id;
  bed.growth = 0;
  garden.seeds -= crop.seedCost;
  return true;
}

/** Water a bed: one can raises its moisture, and the can is spent. */
export function water(garden, bed) {
  if (garden.over || garden.water <= 0) return false;
  bed.moisture = Math.min(100, bed.moisture + WATER_PER_CAN);
  garden.water -= 1;
  return true;
}

/** Harvest a mature crop: it pays and the bed is clear for the next planting. */
export function harvest(garden, bed) {
  if (garden.over || !bed.crop) return false;
  const crop = CROPS.find((entry) => entry.id === bed.crop);
  if (!crop || bed.growth < crop.seedTime) return false;
  garden.gold += crop.sellPrice;
  garden.harvested += 1;
  garden.score += crop.sellPrice;
  bed.crop = null;
  bed.growth = 0;
  return true;
}

export function setTool(garden, tool) {
  garden.tool = tool;
}

/** The day's end: soil dries, crops grow, and the calendar moves on. */
export function endDay(garden) {
  if (garden.over) return 0;
  let events = 0;
  for (let i = 0; i < garden.beds.length; i += 1) {
    const bed = garden.beds[i];
    bed.moisture = Math.max(0, bed.moisture * OVERNIGHT_MOISTURE - DAILY_DRAIN);
    if (bed.crop && bed.moisture >= GROWTH_MOISTURE) {
      bed.growth += GROWTH_PER_DAY;
      if (bed.growth >= cropTime(bed.crop)) events |= EVENT_GROWN;
    }
  }
  garden.day += 1;
  if (garden.day > DAYS_PER_SEASON) {
    garden.day = 1;
    garden.seasonIndex = (garden.seasonIndex + 1) % SEASONS.length;
    if (garden.seasonIndex === 0) garden.year = (garden.year || 1) + 1;
  }
  if (garden.day >= YEAR_DAYS && garden.seasonIndex === 3) garden.over = true;
  return events;
}

function cropTime(cropId) {
  const crop = CROPS.find((entry) => entry.id === cropId);
  return crop ? crop.seedTime : Infinity;
}

/** The stage a crop has reached: five stages spread over its growing time. */
export function stageOf(bed) {
  if (!bed.crop) return -1;
  const total = cropTime(bed.crop);
  const fraction = Math.min(1, bed.growth / total);
  return Math.min(STAGES - 1, Math.floor(fraction * STAGES));
}

/** Advance the garden by one fixed step; the day only turns at midnight. */
export function step(garden, dt) {
  if (garden.over) return EVENT_OVER;
  garden.seconds = (garden.seconds || 0) + dt;
  if (garden.seconds >= 1) {
    garden.seconds -= 1;
    return endDay(garden);
  }
  return 0;
}
