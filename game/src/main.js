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
const status = document.getElementById('status');
const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot');

const renderer = createRenderer(canvas);
let garden = createGarden(seed);
let cursor = { col: 0, row: 0 };
let tool = TOOL_SEED;
let crop = 'radish';

if (shot) {
  garden = stageShot(shot, seed);
  renderer.draw(garden, cursor, tool, crop);
  renderer.draw(garden, cursor, tool, crop);
  window.__shotReady = true;
} else {
  const input = createInput(canvas);
  let last = performance.now();

  function frame(now) {
    let dt = (now - last) / 1000;
    last = now;
    if (dt > 0.25) dt = 0.25;
    const actions = takeActions(input);
    if (actions & ACTION_CONFIRM) useTool();
    if (actions & ACTION_END_DAY) endDay(garden);
    garden = step(garden, dt);
    cursor = input.cursor;
    tool = input.tool;
    crop = input.crop;
    renderer.draw(garden, cursor, tool, crop);
    status.textContent = `day ${garden.day} gold ${garden.gold}`;
    requestAnimationFrame(frame);
  }

  function useTool() {
    const bed = garden.beds[cursor.row * 6 + cursor.col];
    if (tool === TOOL_SEED) plant(garden, bed, crop);
    else if (tool === TOOL_WATER) water(garden, bed);
    else harvest(garden, bed);
  }

  requestAnimationFrame(frame);
}
