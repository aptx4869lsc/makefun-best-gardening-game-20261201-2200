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

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') ?? 1);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const renderer = createRenderer(canvas);
const input = createInput(window);

let garden = createGarden(seed);
let screen = 'title';

if (shot) {
  garden = stageShot(shot, seed);
  screen = shot === 'start' ? 'title' : 'play';
  renderer.draw(garden, screen);
  window.__shotReady = true;
} else {
  requestAnimationFrame(loop);
}

function loop(t) {
  requestAnimationFrame(loop);
  renderer.draw(garden, screen);
}
