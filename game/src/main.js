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

const garden = createGarden(seed);
const renderer = createRenderer(canvas);
const input = createInput(canvas);

if (shot) {
  stageShot(garden, shot);
  renderer.draw(garden);
  renderer.draw(garden);
  window.__shotReady = true;
} else {
  let acc = 0;
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    acc += dt;
    while (acc >= STEP) {
      acc -= STEP;
      if (input.takeAction('Tool')) setTool(garden, (garden.tool + 1) % 3);
      if (input.takeAction('Confirm')) {
        if (garden.tool === TOOL_SEED) plant(garden);
        else if (garden.tool === TOOL_WATER) water(garden);
        else harvest(garden);
      }
      if (input.takeAction('EndDay')) endDay(garden);
      if (input.takeAction('Sell')) {
      }
      if (input.held('ArrowLeft') || input.held('KeyA')) {
        garden.selectedBed = Math.max(0, garden.selectedBed - 1);
      }
      if (input.held('ArrowRight') || input.held('KeyD')) {
        garden.selectedBed = Math.min(garden.beds.length - 1, garden.selectedBed + 1);
      }
      if (garden.over) break;
    }
    renderer.draw(garden);
    if (!garden.over) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
