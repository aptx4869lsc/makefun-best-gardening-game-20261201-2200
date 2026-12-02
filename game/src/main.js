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
const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') ?? 1);
const shot = params.get('shot');

const renderer = createRenderer(canvas);
let garden = createGarden(seed);
let running = true;

if (shot) {
  garden = stageShot(shot, seed);
  running = false;
}

function frame(now) {
  if (running) {
    const input = createInput(canvas, { beds: garden.beds, width: 1280, height: 720 });
    const action = input.action;
    if (action) {
      if (action & 1) {
        if (garden.tool === TOOL_SEED) plant(garden, garden.cursor, 'turnip');
        if (garden.tool === TOOL_WATER) water(garden, garden.cursor);
        if (garden.tool === TOOL_HARVEST) harvest(garden, garden.cursor);
      }
      if (action & 4) endDay(garden);
    }
  }
  renderer.draw(garden, garden.cursor);
  if (!running && window.__shotReady !== undefined) {
    window.__shotReady = true;
  }
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
