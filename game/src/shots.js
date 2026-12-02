// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward from a
// fresh garden for a fixed number of days, planting and watering and harvesting on a simple plan,
// so the frame is what a short season really looks like and the same seed always gives the same frame.
import { BEDS, CROPS } from './config.js';
import { EVENT_GROWN, EVENT_HARVEST, createGarden, endDay, harvest, plant, setTool, water } from './garden.js';

const START_DAYS = 0;
const PLAY_DAYS = 12;
const END_DAYS = 24;

function planDay(garden, day) {
  if (day === 1) {
    plant(garden, 0, 'radish');
    plant(garden, 1, 'lettuce');
    plant(garden, 2, 'tomato');
    plant(garden, 3, 'pumpkin');
    plant(garden, 4, 'radish');
    plant(garden, 5, 'lettuce');
    plant(garden, 6, 'tomato');
    plant(garden, 7, 'pumpkin');
  }
  for (let i = 0; i < BEDS.length; i += 1) water(garden, i);
  if (day === 6) {
    harvest(garden, 0);
    harvest(garden, 4);
  }
  if (day === 12) {
    harvest(garden, 1);
    harvest(garden, 5);
  }
}

export function stageShot(name, seed) {
  const garden = createGarden(seed);
  const days = name === 'start' ? START_DAYS : name === 'play' ? PLAY_DAYS : END_DAYS;
  for (let day = 1; day <= days; day += 1) {
    planDay(garden, day);
    endDay(garden);
  }
  setTool(garden, 1);
  return garden;
}
