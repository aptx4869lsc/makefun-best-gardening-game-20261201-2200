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
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') ?? 1) || 1;
const shot = params.get('shot');

const renderer = createRenderer(canvas);
let garden = createGarden(seed);
let screen = 'title';
let tool = TOOL_SEED;
let cursor = { col: 0, row: 0 };
let acc = 0;
let last = performance.now();

if (shot) {
  garden = stageShot(shot, seed);
  renderer.draw(garden, cursor);
  renderer.draw(garden, cursor);
  window.__shotReady = true;
}

const input = createInput(canvas);

function applyTool() {
  const bed = garden.beds[cursor.col + cursor.row * 8];
  if (tool === TOOL_SEED) {
    const crop = ['carrot', 'lettuce', 'tomato', 'pumpkin'][cursor.col % 4];
    plant(garden, bed, crop);
  } else if (tool === TOOL_WATER) {
    water(garden, bed);
  } else if (tool === TOOL_HARVEST) {
    harvest(garden, bed);
  }
}

function frame(now) {
  const actions = input.take();
  if (screen === 'play') {
    if (actions & ACTION_TOOL) tool = (tool + 1) % 3;
    if (actions & ACTION_CONFIRM) applyTool();
    if (actions & ACTION_END_DAY) endDay(garden);
    if (actions & ACTION_SELL) {
      garden.gold += garden.harvest.carrot * 6 + garden.harvest.lettuce * 4;
      garden.harvest.carrot = 0;
      garden.harvest.lettuce = 0;
    }
    acc += (now - last) / 1000;
    last = now;
    while (acc >= STEP) {
      acc -= STEP;
    }
    if (endDay(garden) & EVENT_OVER) screen = 'end';
  } else {
    last = now;
  }
  renderer.draw(garden, cursor);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
