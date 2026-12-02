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

const PLAN = [
  ['carrot', 'lettuce', 'tomato', 'pumpkin'],
  ['lettuce', 'carrot', 'pumpkin', 'tomato'],
  ['tomato', 'pumpkin', 'carrot', 'lettuce'],
  ['pumpkin', 'tomato', 'lettuce', 'carrot'],
];

export function stageShot(name, seed) {
  const garden = createGarden(seed);
  const days = name === 'start' ? START_DAYS : name === 'play' ? PLAY_DAYS : END_DAYS;
  for (let day = 0; day < days; day += 1) {
    for (let row = 0; row < BED_ROWS; row += 1) {
      for (let col = 0; col < BED_COLS; col += 1) {
        const bed = garden.beds[col + row * BED_COLS];
        if (!bed.crop) plant(garden, bed, PLAN[row][col % 4]);
        water(garden, bed);
      }
    }
    let events = endDay(garden);
    if (events & EVENT_GROWN) {
      for (let row = 0; row < BED_ROWS; row += 1) {
        for (let col = 0; col < BED_COLS; col += 1) {
          harvest(garden, garden.beds[col + row * BED_COLS]);
        }
      }
    }
  }
  return garden;
}
