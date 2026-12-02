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
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot');

let garden = createGarden(seed);
let cursor = { col: 0, row: 0 };
let running = true;

function act() {
  const action = input.action;
  input.action = 0;
  const bed = garden.beds[input.row * 6 + input.col];
  if (action & 1) {
    if (input.tool === 0) plant(garden, bed, 1);
    if (input.tool === 1) water(garden, bed);
    if (input.tool === 2) harvest(garden, bed);
  }
  if (action & 4) endDay(garden);
  if (action & 8) garden.gold += garden.harvest * 6, garden.harvest = 0;
}

function frame() {
  if (running) {
    act();
    if (garden.over) running = false;
  }
  renderer.draw(garden, cursor);
  if (shot) window.__shotReady = true;
  requestAnimationFrame(frame);
}

if (shot) {
  garden = stageShot(shot, seed);
  renderer.draw(garden, cursor);
  window.__shotReady = true;
} else {
  requestAnimationFrame(frame);
}
