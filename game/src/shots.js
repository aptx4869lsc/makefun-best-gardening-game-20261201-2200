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
  const days = name === 'start' ? START_DAYS : name === 'play' ? PLAY_DAYS : END_DAYS;
  for (let day = 0; day < days; day++) {
    for (let row = 0; row < BED_ROWS; row++) {
      for (let col = 0; col < BED_COLS; col++) {
        const bed = garden.beds[col + row * BED_COLS];
        if (!bed.crop && garden.seeds > 0) {
          const crop = CROPS.carrot;
          plant(garden, col, row, crop);
        }
        if (bed.crop && bed.moisture < 4) water(garden, col, row);
        if (bed.crop && bed.stage === 4) harvest(garden, col, row);
      }
    }
    endDay(garden);
  }
  return garden;
}
