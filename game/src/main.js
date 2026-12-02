// Boot and the one loop: input is read every frame, the garden advances in fixed 1/60 s steps
// (several in a slow frame, none in a fast one), and the renderer paints what is there. The game
// moves between three screens: title, play and year end.
//
// ?seed=N fixes the garden. ?shot=start|play|end (with &seed=N) stages that scene instead of
// running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { STEP } from './config.js';
import { createInput, TOOL_HARVEST, TOOL_SEED, TOOL_WATER } from './input.js';
import { createGarden, endDay, harvest, plant, setTool, water, EVENT_OVER } from './garden.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const renderer = createRenderer(canvas);
const input = createInput(canvas);
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);
const shot = params.get('shot');

let garden = createGarden(seed);
let screen = 'title';
let cursor = 4;

function applyInput() {
  const actions = input.actions;
  input.actions = 0;
  if (actions & ACTION_TOOL) garden.tool = (garden.tool + 1) % 3;
  if (actions & ACTION_CONFIRM) {
    const bed = garden.beds[cursor];
    if (garden.tool === TOOL_SEED) plant(garden, bed, 'carrot');
    if (garden.tool === TOOL_WATER) water(garden, bed);
    if (garden.tool === TOOL_HARVEST) harvest(garden, bed);
  }
  if (actions & ACTION_END_DAY) endDay(garden);
  if (actions & ACTION_SELL) garden.gold += 1;
}

function frame() {
  applyInput();
  renderer.draw(garden, cursor);
  if (garden.over) screen = 'end';
  requestAnimationFrame(frame);
}

if (shot) {
  garden = stageShot(shot, seed);
  renderer.draw(garden, 4);
  window.__shotReady = true;
} else {
  requestAnimationFrame(frame);
}
