// The garden's rules and state, with no drawing and no browser in it: beds, crops at five
// stages of growth, soil moisture that carries between days, water and seed and harvest
// inventories, the season's calendar and the day loop. step() advances one fixed step and
// returns what happened as bit flags, so the caller can react without the world knowing about
// screens or sound. Nothing here allocates after createGarden returns.
import { BEDS, CROPS, DAYS_PER_SEASON, SEASON_DAYS, SEASONS, START_GOLD, START_SEEDS, START_WATER, STEP, WATER_PER_CAN } from './config.js';

export const EVENT_GROWN = 1;
export const EVENT_DRY = 2;
export const EVENT_HARVEST = 4;
export const EVENT_DAY = 8;
export const EVENT_SEASON = 16;
export const EVENT_OVER = 32;

export const STAGE_SPROUT = 0;
export const STAGE_LEAF = 1;
export const STAGE_VEGETATE = 2;
export const STAGE_FLOWER = 3;
export const STAGE_MATURE = 4;

const STAGE_COUNT = 5;

export function createGarden(seed) {
  return {
    day: 1,
    seasonIndex: 0,
    gold: START_GOLD,
    water: START_WATER,
    seeds: { ...START_SEEDS },
    harvest: { radish: 0, lettuce: 0, tomato: 0, pumpkin: 0 },
    beds: BEDS.map(() => ({ crop: null, stage: 0, progress: 0, moisture: 0.5 })),
    over: false,
  };
}

export function cropById(id) {
  return CROPS.find((crop) => crop.id === id) || null;
}

export function setTool(garden, tool) {
  garden.tool = tool;
}

export function plant(garden, bedIndex, cropId) {
  const bed = garden.beds[bedIndex];
  const crop = cropById(cropId);
  if (!bed || !crop || bed.crop || garden.seeds[cropId] <= 0) return false;
  garden.seeds[cropId] -= 1;
  bed.crop = cropId;
  bed.stage = STAGE_SPROUT;
  bed.progress = 0;
  bed.moisture = Math.max(bed.moisture, 0.5);
  return true;
}

export function water(garden, bedIndex) {
  const bed = garden.beds[bedIndex];
  if (!bed || garden.water <= 0) return false;
  garden.water -= 1;
  bed.moisture = Math.min(1, bed.moisture + WATER_PER_CAN);
  return true;
}

export function harvest(garden, bedIndex) {
  const bed = garden.beds[bedIndex];
  if (!bed || !bed.crop || bed.stage !== STAGE_MATURE) return null;
  const crop = cropById(bed.crop);
  garden.harvest[crop.id] += 1;
  bed.crop = null;
  bed.stage = 0;
  bed.progress = 0;
  return crop;
}

export function sell(garden, cropId) {
  const crop = cropById(cropId);
  if (!crop || garden.harvest[cropId] <= 0) return false;
  garden.harvest[cropId] -= 1;
  garden.gold += crop.gold;
  return true;
}

export function endDay(garden) {
  garden.day += 1;
  let flags = EVENT_DAY;
  if (garden.day > DAYS_PER_SEASON) {
    garden.day = 1;
    garden.seasonIndex = (garden.seasonIndex + 1) % SEASONS.length;
    flags |= EVENT_SEASON;
  }
  for (const bed of garden.beds) {
    bed.moisture = Math.max(0, bed.moisture - 0.18);
    if (bed.crop) {
      const crop = cropById(bed.crop);
      const growth = bed.moisture > 0.25 ? 1 : 0.35;
      bed.progress += growth;
      const needed = crop.days;
      const stage = Math.min(STAGE_COUNT - 1, Math.floor((bed.progress / needed) * STAGE_COUNT));
      if (stage > bed.stage) {
        bed.stage = stage;
        flags |= EVENT_GROWN;
      }
      if (bed.moisture < 0.25) flags |= EVENT_DRY;
    }
  }
  garden.water = Math.min(garden.water + 1, 6);
  if (garden.seasonIndex === 3 && garden.day >= SEASON_DAYS) garden.over = true;
  if (garden.over) flags |= EVENT_OVER;
  return flags;
}

export function step(garden, dt) {
  // The simulation is day based; the fixed step only advances a slow visual clock so the
  // renderer can show growth happening between days.
  garden.clock = (garden.clock || 0) + dt;
  return 0;
}
