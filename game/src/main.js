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
const statusNode = document.getElementById('status');
const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot');

const renderer = createRenderer(canvas);
let garden = createGarden(seed);
let input = createInput(canvas, { width: 1280, height: 720 });
let screen = 'title';

function applyAction() {
  if (screen !== 'play') return;
  if (input.action & 1) {
    if (input.tool === 0) plant(garden, input.bed, 'radish');
    if (input.tool === 1) water(garden, input.bed);
    if (input.tool === 2) harvest(garden, input.bed);
  }
  if (input.action & 2) setTool(garden, input.tool);
  if (input.action & 4) {
    const flags = endDay(garden);
    if (flags & EVENT_OVER) screen = 'end';
  }
  if (input.action & 8) {
    sell(garden, 'radish');
    sell(garden, 'lettuce');
    sell(garden, 'tomato');
    sell(garden, 'pumpkin');
  }
  input.action = 0;
}

import { sell } from './garden.js';

function loop(now) {
  applyAction();
  garden = step(garden, STEP);
  renderer.draw(garden, screen, input);
  statusNode.textContent = `${screen} ${garden.day}`;
  requestAnimationFrame(loop);
}

if (shot) {
  garden = stageShot(shot, seed);
  renderer.draw(garden, 'play', input);
  window.__shotReady = true;
} else {
  requestAnimationFrame(loop);
}
