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

function plan(garden, days) {
  const cropKeys = Object.keys(CROPS);
  let i = 0;
  for (let day = 0; day < days; day += 1) {
    for (let bed = 0; bed < garden.beds.length; bed += 1) {
      const target = garden.beds[bed];
      if (!target.crop && garden.seeds > 0 && bed % 3 === 0) {
        plant(garden, target, cropKeys[i % cropKeys.length] === 'bean' ? 2 : 1);
        i += 1;
      }
      if (target.crop && target.moisture < 0.6 && garden.water > 0) water(garden, target);
      if (target.crop && target.growth >= CROPS[target.crop].days) harvest(garden, target);
    }
    endDay(garden);
  }
}

export function stageShot(which, seed) {
  const garden = createGarden(seed);
  if (which === 'start') return garden;
  if (which === 'play') { plan(garden, PLAY_DAYS); return garden; }
  plan(garden, END_DAYS);
  return garden;
}
