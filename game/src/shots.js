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
    setTool(garden, 0);
    garden.selectedBed = 0;
    plant(garden);
    garden.selectedBed = 1;
    plant(garden);
    garden.selectedBed = 2;
    setTool(garden, 1);
    plant(garden);
    return;
  }
  if (day === 2) {
    garden.selectedBed = 0; water(garden);
    garden.selectedBed = 1; water(garden);
    garden.selectedBed = 2; water(garden);
    return;
  }
  if (day === 4) {
    garden.selectedBed = 3; setTool(garden, 2); plant(garden);
    garden.selectedBed = 4; setTool(garden, 0); plant(garden);
    return;
  }
  if (day === 5) {
    garden.selectedBed = 3; water(garden);
    garden.selectedBed = 4; water(garden);
    return;
  }
  if (day === 7) {
    garden.selectedBed = 0; harvest(garden);
    garden.selectedBed = 1; harvest(garden);
    return;
  }
  if (day === 8) {
    garden.selectedBed = 2; harvest(garden);
    return;
  }
  if (day === 10) {
    garden.selectedBed = 3; harvest(garden);
    garden.selectedBed = 4; harvest(garden);
    return;
  }
}

export function stageShot(garden, name) {
  const days = name === 'start' ? START_DAYS : name === 'play' ? PLAY_DAYS : END_DAYS;
  for (let day = 1; day <= days; day++) {
    planDay(garden, day);
    endDay(garden);
  }
  return garden;
}
