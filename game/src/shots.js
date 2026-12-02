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

export function stageShot(name, seed) {
  const garden = createGarden(seed);
  const crop = 'carrot';
  let days = 0;
  if (name === 'start') days = START_DAYS;
  else if (name === 'play') days = PLAY_DAYS;
  else days = END_DAYS;

  for (let d = 0; d < days; d += 1) {
    for (let row = 0; row < BED_ROWS; row += 1) {
      for (let col = 0; col < BED_COLS; col += 1) {
        const bed = garden.beds[col + row * BED_COLS];
        if (!bed.crop && garden.seeds > 0 && (col + row) % 2 === 0) {
          plant(garden, col, row, crop);
        }
        if (bed.crop && bed.moisture < 0.4 && garden.water > 0) {
          water(garden, col, row);
        }
        if (bed.stage === 4) {
          harvest(garden, col, row);
        }
      }
    }
    endDay(garden);
  }
  return garden;
}
