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
  for (let day = 0; day < days; day++) {
    for (let row = 0; row < BED_ROWS; row++) {
      for (let col = 0; col < BED_COLS; col++) {
        const bed = garden.beds[col + row * BED_COLS];
        if (bed.crop < 0 && garden.seeds > 0) plant(garden, col, row);
        if (bed.crop >= 0 && bed.moisture < 0.35) water(garden, col, row);
      }
    }
    for (let row = 0; row < BED_ROWS; row++) {
      for (let col = 0; col < BED_COLS; col++) {
        const bed = garden.beds[col + row * BED_COLS];
        if (bed.crop >= 0 && bed.age >= CROPS[bed.crop].days) harvest(garden, col, row);
      }
    }
    endDay(garden);
  }
}

export function stageShot(name, seed) {
  const garden = createGarden(seed);
  if (name === 'start') {
    garden.screen = 'title';
    return garden;
  }
  if (name === 'play') {
    garden.screen = 'play';
    plan(garden, PLAY_DAYS);
    return garden;
  }
  garden.screen = 'play';
  plan(garden, END_DAYS);
  return garden;
}
