// Keyboard and pointer input. Held keys give a bed cursor and a tool; one-shot presses
// (confirm, tool, end day, sell) are queued as bit flags and taken once by the loop.

export const ACTION_CONFIRM = 1;
export const ACTION_TOOL = 2;
export const ACTION_END_DAY = 4;
export const ACTION_SELL = 8;

export const TOOL_SEED = 0;
export const TOOL_WATER = 1;
export const TOOL_HARVEST = 2;

export const KEY_TOOL = { KeyQ: TOOL_SEED, KeyW: TOOL_WATER, KeyE: TOOL_HARVEST };

export function createInput(canvas, field) {
  const state = {
    action: 0,
    tool: TOOL_SEED,
    bed: 0,
    pointer: { x: 0, y: 0, inside: false },
  };

  function bedAt(x, y) {
    const scale = Math.min(field.width / canvas.clientWidth, field.height / canvas.clientHeight);
    const lx = (x - (canvas.clientWidth - field.width / scale) / 2) * scale;
    const ly = (y - (canvas.clientHeight - field.height / scale) / 2) * scale;
    for (let i = 0; i < 8; i += 1) {
      const bed = BEDS[i];
      if (lx >= bed.x && lx <= bed.x + bed.w && ly >= bed.y && ly <= bed.y + bed.h) return i;
    }
    return -1;
  }

  canvas.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect();
    state.pointer.x = event.clientX - rect.left;
    state.pointer.y = event.clientY - rect.top;
    state.pointer.inside = true;
    const hit = bedAt(state.pointer.x, state.pointer.y);
    if (hit >= 0) state.bed = hit;
  });

  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const hit = bedAt(x, y);
    if (hit >= 0) state.bed = hit;
    state.action |= ACTION_CONFIRM;
  });

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
      state.action |= ACTION_END_DAY;
      event.preventDefault();
      return;
    }
    if (event.code === 'KeyS') {
      state.action |= ACTION_SELL;
      return;
    }
    const tool = KEY_TOOL[event.code];
    if (tool !== undefined) {
      state.tool = tool;
      state.action |= ACTION_TOOL;
      return;
    }
    if (event.code === 'ArrowLeft') state.bed = (state.bed + 7) % 8;
    if (event.code === 'ArrowRight') state.bed = (state.bed + 1) % 8;
    if (event.code === 'ArrowUp') state.bed = (state.bed + 4) % 8;
    if (event.code === 'ArrowDown') state.bed = (state.bed + 4) % 8;
  });

  return state;
}

import { BEDS } from './config.js';
