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
  let days = name === 'start' ? START_DAYS : name === 'play' ? PLAY_DAYS : END_DAYS;
  for (let d = 0; d < days; d++) {
    for (let i = 0; i < garden.beds.length; d++) {
      const bed = garden.beds[i];
      if (!bed.crop && garden.seeds >= 1) {
        plant(garden, i, 'carrot');
      }
      if (bed.crop && bed.moisture < 0.4) {
        water(garden, i);
      }
    }
    const events = endDay(garden);
    if (events & EVENT_GROWN) {
      for (let i = 0; i < garden.beds.length; i++) {
        if (garden.beds[i].crop) garden.gold += harvest(garden, i);
      }
    }
  }
  return garden;
}
