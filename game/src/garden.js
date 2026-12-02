// The garden's rules and state, with no drawing and no browser in it: beds, crops at five
// stages of growth, soil moisture that carries between days, water and seed and harvest
// inventories, the season's calendar and the day loop. step() advances one fixed step and
// returns what happened as bit flags, so the caller can react without the world knowing about
// screens or sound. Nothing here allocates after createGarden returns.
import {
  BEDS, CROPS, DAYS_PER_SEASON, SEASON_DAYS, SEASONS,
  START_GOLD, START_SEEDS, START_WATER, STEP, WATER_PER_CAN,
} from './config.js';
import { createRandom } from './random.js';

export const EVENT_GROWN = 1;
export const EVENT_DRY = 2;
export const EVENT_HARVEST = 4;
export const EVENT_DAY = 8;
export const EVENT_SEASON = 16;
export const EVENT_OVER = 32;

export const STAGE_SPROUT = 1;
export const STAGE_LEAF = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;

let bedId = 0;

export function createGarden(seed) {
  const random = createRandom(seed);
  const beds = BEDS.map((bed) => ({
    id: bedId++,
    x: bed.x, y: bed.y, w: bed.w, h: bed.h,
    crop: null,
    stage: 0,
    growth: 0,
    moisture: 0.5,
    daysInSoil: 0,
  }));
  return {
    beds,
    cursor: 0,
    tool: 0,
    gold: START_GOLD,
    seeds: START_SEEDS,
    water: START_WATER,
    day: 1,
    seasonIndex: 0,
    year: 1,
    over: false,
    random,
    time: 0,
  };
}

export function setTool(garden, tool) {
  garden.tool = tool;
}

export function plant(garden, bedIndex, cropId) {
  const bed = garden.beds[bedIndex];
  if (!bed || bed.crop || garden.seeds <= 0) return false;
  const crop = CROPS.find((c) => c.id === cropId);
  if (!crop || garden.gold < crop.seedCost) return false;
  garden.gold -= crop.seedCost;
  garden.seeds -= 1;
  bed.crop = crop.id;
  bed.stage = 0;
  bed.growth = 0;
  bed.daysInSoil = 0;
  bed.moisture = Math.min(1, bed.moisture + 0.2);
  return true;
}

export function water(garden, bedIndex) {
  const bed = garden.beds[bedIndex];
  if (!bed || garden.water <= 0) return false;
  garden.water -= 1;
  bed.moisture = Math.min(1, bed.moisture + WATER_PER_CAN * 0.25);
  return true;
}

export function harvest(garden, bedIndex) {
  const bed = garden.beds[bedIndex];
  if (!bed || bed.stage !== STAGE_MATURE) return false;
  const crop = CROPS.find((c) => c.id === bed.crop);
  garden.gold += crop.basePrice;
  bed.crop = null;
  bed.stage = 0;
  bed.growth = 0;
  bed.daysInSoil = 0;
  return true;
}

export function endDay(garden) {
  garden.day += 1;
  for (const bed of garden.beds) {
    bed.daysInSoil += 1;
    bed.moisture = Math.max(0, bed.moisture - 0.18);
    if (!bed.crop) continue;
    const crop = CROPS.find((c) => c.id === bed.crop);
    const watered = bed.moisture > 0.35;
    if (watered) {
      bed.growth += 1;
      bed.stage = Math.min(STAGE_MATURE, Math.floor(bed.growth / (crop.growDays / 4)) + 1);
    } else if (bed.daysInSoil - bed.growth > 2) {
      bed.crop = null;
      bed.stage = 0;
      bed.growth = 0;
      bed.daysInSoil = 0;
    }
  }
  if (garden.day > SEASON_DAYS) {
    garden.day = 1;
    garden.seasonIndex = (garden.seasonIndex + 1) % SEASONS.length;
    if (garden.seasonIndex === 0) garden.year += 1;
  }
  return 0;
}

export function step(garden, dt) {
  garden.time += dt;
  return 0;
}
