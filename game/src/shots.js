// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward from a
// fresh garden for a fixed number of days, planting and watering and harvesting on a simple plan,
// so the frame is what a short season really looks like and the same seed always gives the same frame.
import { BED_COLS, BED_ROWS, CROPS } from './config.js';
import {
  EVENT_GROWN, EVENT_HARVEST, createGarden, endDay, harvest, plant, setTool, water,
} from './garden.js';

const START_DAYS = 0;
const PLAY_DAYS = 12;
const END_DAYS = 24;

/** A simple plan: plant the first beds, water them, and harvest what is ready. */
function playPlan(garden) {
  const plan = [
    { col: 0, row: 0, crop: 'radish' },
    { col: 1, row: 0, crop: 'lettuce' },
    { col: 2, row: 0, crop: 'carrot' },
    { col: 3, row: 0, crop: 'pumpkin' },
    { col: 0, row: 1, crop: 'radish' },
    { col: 1, row: 1, crop: 'lettuce' },
  ];
  for (let day = 0; day < 30; day += 1) {
    for (let i = 0; i < plan.length; i += 1) {
      const bed = garden.beds[plan[i].row * BED_COLS + plan[i].col];
      if (!bed.crop) plant(garden, bed, plan[i].crop);
      water(garden, bed);
      if (bed.growth >= cropTime(bed.crop)) harvest(garden, bed);
    }
    endDay(garden);
  }
}

function cropTime(cropId) {
  const crop = CROPS.find((entry) => entry.id === cropId);
  return crop ? crop.seedTime : Infinity;
}

export function stageShot(name, seed) {
  const garden = createGarden(seed);
  if (name === 'start') return garden;
  if (name === 'play') {
    playPlan(garden);
    return garden;
  }
  playPlan(garden);
  return garden;
}
