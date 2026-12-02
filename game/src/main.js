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

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed')) || 1;
const shot = params.get('shot');

let garden = createGarden(seed);
let screen = 'title';
let acc = 0;
let last = performance.now();

if (shot) {
  garden = stageShot(shot, seed);
  screen = shot === 'start' ? 'title' : 'play';
  renderer.draw(garden, screen);
  renderer.draw(garden, screen);
  window.__shotReady = true;
}

function applyActions(actions) {
  if (actions & 1) {
    const col = garden.cursor % 8;
    const row = Math.floor(garden.cursor / 8);
    if (garden.tool === TOOL_SEED) plant(garden, col, row, 'carrot');
    else if (garden.tool === TOOL_WATER) water(garden, col, row);
    else harvest(garden, col, row);
  }
  if (actions & 2) garden.tool = (garden.tool + 1) % 3;
  if (actions & 4) endDay(garden);
}

function frame(now) {
  const dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  acc += dt;
  while (acc >= STEP) {
    acc -= STEP;
    const actions = input.take();
    if (screen === 'play') applyActions(actions);
    if (actions & 8) screen = 'title';
    if (screen === 'play' && garden.over) screen = 'end';
  }
  renderer.draw(garden, screen);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
