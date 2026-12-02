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
  const queued = { actions: 0, col: 0, row: 0 };

  function colRow(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    return {
      col: Math.max(0, Math.min(7, Math.floor((x * 1280 - 64) / (120 + 16)))),
      row: Math.max(0, Math.min(4, Math.floor((y * 720 - 64) / (88 + 16)))),
    };
  }

  function onKeyDown(event) {
    if (event.repeat) return;
    held.add(event.key);
    if (event.key === 'Enter') queued.actions |= ACTION_CONFIRM;
    if (event.key === 't') queued.actions |= ACTION_TOOL;
    if (event.key === ' ') queued.actions |= ACTION_END_DAY;
    if (event.key === 's') queued.actions |= ACTION_SELL;
  }

  function onKeyUp(event) {
    held.delete(event.key);
  }

  function onPointerDown(event) {
    const { col, row } = colRow(event.clientX, event.clientY);
    queued.col = col;
    queued.row = row;
    queued.actions |= ACTION_CONFIRM;
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('pointerdown', onPointerDown);

  return {
    takeActions() {
      const actions = queued.actions;
      queued.actions = 0;
      return actions;
    },
    cursor() {
      return { col: queued.col, row: queued.row };
    },
    isHeld(key) {
      return held.has(key);
    },
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointerDown);
    },
  };
}
