// Keyboard and pointer input. Held keys give a bed cursor and a tool; one-shot presses
// (confirm, tool, end day, sell) are queued as bit flags and taken once by the loop.

export const ACTION_CONFIRM = 1;
export const ACTION_TOOL = 2;
export const ACTION_END_DAY = 4;
export const ACTION_SELL = 8;

export const TOOL_SEED = 0;
export const TOOL_WATER = 1;
export const TOOL_HARVEST = 2;

export function createInput(canvas) {
  const held = new Set();
  const queued = 0;
  let cursor = 0;
  let tool = 0;

  function onKeyDown(e) {
    if (held.has(e.code)) return;
    held.add(e.code);
    if (e.code === 'Enter') queued |= ACTION_CONFIRM;
    if (e.code === 'KeyQ') queued |= ACTION_TOOL;
    if (e.code === 'Space') queued |= ACTION_END_DAY;
    if (e.code === 'KeyE') queued |= ACTION_SELL;
  }
  function onKeyUp(e) { held.delete(e.code); }

  canvas.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('keyup', onKeyUp);

  return {
    get cursor() { return cursor; },
    get tool() { return tool; },
    get queued() { return queued; },
    clearQueue() { queued = 0; },
    move(delta) { cursor = (cursor + delta + BED_COUNT) % BED_COUNT; },
    setTool(t) { tool = t; },
  };
}

const BED_COUNT = 40;
