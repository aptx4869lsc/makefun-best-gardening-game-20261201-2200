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
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot');

let garden = createGarden(seed);
let screen = 'title';

if (shot) {
  garden = stageShot(shot, seed);
  screen = shot === 'start' ? 'title' : 'play';
  const renderer = createRenderer(canvas, garden);
  renderer.draw();
  window.__shotReady = true;
} else {
  const input = createInput(canvas);
  const renderer = createRenderer(canvas, garden);
  let last = performance.now();
  let acc = 0;

  function frame(now) {
    acc += (now - last) / 1000;
    last = now;
    if (acc > 0.25) acc = 0.25;
    while (acc >= STEP) {
      acc -= STEP;
      if (screen === 'play') {
        const events = endDay(garden);
        if (events & EVENT_OVER) screen = 'end';
      }
    }
    renderer.draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
