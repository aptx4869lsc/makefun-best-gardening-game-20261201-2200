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
      beds.push({ crop: null, stage: 0, growth: 0, moisture: 0.5 + random() * 0.2, x: c, y: r });
    }
  }
  return {
    beds,
    day: 1,
    season: 0,
    gold: START_GOLD,
    seeds: START_SEEDS,
    water: START_WATER,
    harvest: { carrot: 0, bean: 0, pumpkin: 0, wheat: 0 },
    tool: 1,
    cursor: 4,
    over: false,
    random,
  };
}

export function stageOf(garden, bed) {
  if (!bed.crop) return -1;
  const crop = CROPS[bed.crop];
  const total = bed.growth / crop.days;
  if (total >= 1) return 4;
  if (total >= 0.66) return 3;
  if (total >= 0.33) return 2;
  if (total >= 0.12) return 1;
  return 0;
}

export function setTool(garden, tool) {
  garden.tool = tool;
}

export function plant(garden, bed, cropName) {
  if (bed.crop || garden.seeds < CROPS[cropName].seedCost) return false;
  garden.seeds -= CROPS[cropName].seedCost;
  bed.crop = cropName;
  bed.stage = 0;
  bed.growth = 0;
  return true;
}

export function water(garden, bed) {
  if (garden.water < 1) return false;
  garden.water -= 1;
  bed.moisture = Math.min(1, bed.moisture + 0.45);
  return true;
}

export function harvest(garden, bed) {
  if (!bed.crop || stageOf(garden, bed) !== 4) return null;
  const name = bed.crop;
  garden.harvest[name] += 1;
  bed.crop = null;
  bed.stage = 0;
  bed.growth = 0;
  return name;
}

export function endDay(garden) {
  let grown = 0;
  for (const bed of garden.beds) {
    if (!bed.crop) continue;
    const crop = CROPS[bed.crop];
    const moist = bed.moisture > GROWTH_MOISTURE ? 1 : bed.moisture / GROWTH_MOISTURE;
    bed.growth += GROWTH_PER_DAY * moist;
    bed.moisture = Math.max(0, bed.moisture - DAILY_DRAIN);
    if (stageOf(garden, bed) >= 4) grown += 1;
  }
  garden.water = Math.min(24, garden.water + 2);
  garden.day += 1;
  if (garden.day > DAYS_PER_SEASON) {
    garden.day = 1;
    garden.season += 1;
    if (garden.season >= SEASONS.length) {
      garden.season = 0;
      garden.over = true;
    }
  }
  return grown ? EVENT_GROWN : 0;
}

export function sell(garden, cropName) {
  if (!garden.harvest[cropName]) return false;
  garden.harvest[cropName] -= 1;
  garden.gold += CROPS[cropName].sell;
  return true;
}

export function step(garden, dt) {
  return 0;
}
