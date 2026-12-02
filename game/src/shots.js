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

function runScene(seed, days, plan) {
  const garden = createGarden(seed);
  for (let day = 0; day < days; day += 1) {
    plan(garden, day);
    for (const bed of garden.beds) {
      if (bed.crop && Math.random() < 0.5) water(garden, bed);
    }
    endDay(garden);
  }
  return garden;
}

export function stageShot(name, seed) {
  if (name === 'start') {
    const garden = createGarden(seed);
    plant(garden, garden.beds[0], 'wheat');
    plant(garden, garden.beds[1], 'carrot');
    water(garden, garden.beds[0]);
    return garden;
  }
  if (name === 'play') {
    return runScene(seed, PLAY_DAYS, (garden, day) => {
      const bed = garden.beds[(day * 3) % garden.beds.length];
      if (!bed.crop && garden.seeds > 0) plant(garden, bed, CROPS[Object.keys(CROPS)[day % 4]]);
      if (bed.crop && bed.moisture < 0.5) water(garden, bed);
      if (bed.crop && bed.growth >= CROPS[bed.crop].days) harvest(garden, bed);
    });
  }
  return runScene(seed, END_DAYS, (garden, day) => {
    const bed = garden.beds[(day * 5) % garden.beds.length];
    if (!bed.crop && garden.seeds > 0) plant(garden, bed, CROPS[Object.keys(CROPS)[day % 4]]);
    if (bed.crop && bed.moisture < 0.5) water(garden, bed);
    if (bed.crop && bed.growth >= CROPS[bed.crop].days) harvest(garden, bed);
  });
}
