// The garden's rules and state, with no drawing and no browser in it: beds, crops at five
// stages of growth, soil moisture that carries between days, water and seed and harvest
// inventories, the season's calendar and the day loop. step() advances one fixed step and
// returns what happened as bit flags, so the caller can react without the world knowing about
// screens or sound. Nothing here allocates after createGarden returns.
import { BEDS, CROPS, DAYS_PER_SEASON, SEASON_DAYS, SEASONS, START_GOLD, START_SEEDS, STEP, WATER_PER_CAN } from './config.js';

export const EVENT_GROWN = 1;
export const EVENT_DRY = 2;
export const EVENT_HARVEST = 4;
export const EVENT_DAY = 8;
export const EVENT_SEASON = 16;
export const EVENT_OVER = 32;

export const STAGE_SPROUT = 0;
export const STAGE_LEAF = 1;
export const STAGE_VEGETATE = 2;
export const STAGE_MATURE = 3;
export const STAGE_FLOWER = 4;

export function createGarden(seed) {
  const random = createRandom(seed);
  const beds = BEDS.map((bed, index) => ({
    id: bed.id,
    x: bed.x,
    y: bed.y,
    w: bed.w,
    h: bed.h,
    crop: null,
    stage: STAGE_SPROUT,
    growth: 0,
    moisture: 0.5,
    plantedDay: 0,
  }));
  return {
    random,
    beds,
    day: 1,
    seasonIndex: 0,
    gold: START_GOLD,
    seeds: { ...START_SEEDS },
    harvest: { carrot: 0, bean: 0, pumpkin: 0 },
    waterCans: 3,
    selectedBed: 0,
    tool: 0,
    message: 'Plant a seed, water it, and end the day.',
    over: false,
    history: [],
  };
}

function cropFor(bed) { return bed.crop; }

function stageFor(crop, growth) {
  const total = CROPS[crop].growDays;
  const ratio = Math.min(1, growth / total);
  if (ratio >= 1) return STAGE_MATURE;
  if (ratio >= 0.66) return STAGE_VEGETATE;
  if (ratio >= 0.33) return STAGE_LEAF;
  return STAGE_SPROUT;
}

export function selectBed(garden, index) {
  if (index < 0 || index >= garden.beds.length) return false;
  garden.selectedBed = index;
  return true;
}

export function moveCursor(garden, keys) {
  const step = 1 / 12;
  if (keys.has('ArrowLeft') || keys.has('KeyA')) {
    garden.selectedBed = Math.max(0, garden.selectedBed - step > 0 ? garden.selectedBed - 1 : 0);
  }
  if (keys.has('ArrowRight') || keys.has('KeyD')) {
    garden.selectedBed = Math.min(garden.beds.length - 1, garden.selectedBed + 1);
  }
  return garden.selectedBed;
}

export function setTool(garden, tool) {
  garden.tool = Math.max(0, Math.min(2, tool));
  return garden.tool;
}

export function plant(garden) {
  const bed = garden.beds[garden.selectedBed];
  if (!bed || bed.crop) return false;
  const crop = garden.tool === 0 ? 'carrot' : garden.tool === 1 ? 'bean' : 'pumpkin';
  if (garden.seeds[crop] <= 0) {
    garden.message = 'No ' + CROPS[crop].name.toLowerCase() + ' seeds left.';
    return false;
  }
  garden.seeds[crop] -= 1;
  bed.crop = crop;
  bed.stage = STAGE_SPROUT;
  bed.growth = 0;
  bed.moisture = Math.max(bed.moisture, 0.45);
  bed.plantedDay = garden.day;
  garden.message = 'Planted ' + CROPS[crop].name + ' in ' + bed.id + '.';
  return true;
}

export function water(garden) {
  const bed = garden.beds[garden.selectedBed];
  if (!bed || !bed.crop || garden.waterCans <= 0) return false;
  garden.waterCans -= 1;
  bed.moisture = Math.min(1, bed.moisture + 1 / WATER_PER_CAN);
  garden.message = 'Watered ' + bed.id + '.';
  return true;
}

export function harvest(garden) {
  const bed = garden.beds[garden.selectedBed];
  if (!bed || !bed.crop) return false;
  if (stageFor(bed.crop, bed.growth) < STAGE_MATURE) {
    garden.message = 'Not ready to harvest yet.';
    return false;
  }
  garden.harvest[bed.crop] += 1;
  bed.crop = null;
  bed.stage = STAGE_SPROUT;
  bed.growth = 0;
  bed.moisture = Math.max(0.2, bed.moisture - 0.2);
  garden.message = 'Harvested ' + CROPS[bed.crop].name + '.';
  return true;
}

export function sell(garden) {
  let total = 0;
  let count = 0;
  for (const crop of Object.keys(garden.harvest)) {
    total += garden.harvest[crop] * cropPrice(crop);
    count += garden.harvest[crop];
    garden.harvest[crop] = 0;
  }
  if (count === 0) {
    garden.message = 'Nothing to sell.';
    return false;
  }
  garden.gold += total;
  garden.message = 'Sold ' + count + ' crops for ' + total + ' gold.';
  return true;
}

export function cropPrice(crop) {
  return { carrot: 6, bean: 10, pumpkin: 20 }[crop] || 0;
}

export function endDay(garden) {
  let events = 0;
  for (const bed of garden.beds) {
    if (!bed.crop) continue;
    const need = CROPS[bed.crop].waterNeed / 6;
    if (bed.moisture < need) {
      bed.growth = Math.max(0, bed.growth - 0.5);
      bed.moisture = Math.max(0, bed.moisture - 0.05);
      events |= EVENT_DRY;
      continue;
    }
    bed.growth += 1;
    bed.moisture = Math.max(0, bed.moisture - 0.18);
    const stage = stageFor(bed.crop, bed.growth);
    if (stage !== bed.stage) {
      bed.stage = stage;
      events |= EVENT_GROWN;
    }
    if (stage >= STAGE_MATURE) events |= EVENT_HARVEST;
  }
  garden.day += 1;
  garden.waterCans = Math.min(6, garden.waterCans + 1);
  if (garden.day > SEASON_DAYS) {
    garden.day = 1;
    garden.seasonIndex += 1;
    events |= EVENT_SEASON;
    if (garden.seasonIndex >= SEASONS.length) {
      garden.seasonIndex = 0;
      garden.over = true;
      events |= EVENT_OVER;
    }
  }
  garden.history.push({ day: garden.day, season: garden.seasonIndex, gold: garden.gold });
  events |= EVENT_DAY;
  garden.message = 'Day ' + garden.day + ' of ' + SEASONS[garden.seasonIndex] + '.';
  return events;
}

export function seasonName(garden) { return SEASONS[garden.seasonIndex]; }
export function dayOfSeason(garden) { return garden.day; }
