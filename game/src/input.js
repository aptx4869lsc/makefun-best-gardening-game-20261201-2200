// Keyboard and pointer input. Held keys give a bed cursor and a tool; one-shot presses
// (confirm, tool, end day, sell) are queued as bit flags and taken once by the loop.

export const ACTION_CONFIRM = 1;
export const ACTION_TOOL = 2;
export const ACTION_END_DAY = 4;
export const ACTION_SELL = 8;

export const TOOL_SEED = 0;
export const TOOL_WATER = 1;
export const TOOL_HARVEST = 2;

export const KEY_TO_TOOL = {
  Digit1: TOOL_SEED,
  Digit2: TOOL_WATER,
  Digit3: TOOL_HARVEST,
};

export function createInput(canvas) {
  const held = new Set();
  const queued = [];
  let cursor = { col: 0, row: 0 };

  function onKeyDown(event) {
    if (event.repeat) return;
    held.add(event.code);
    if (event.code === 'Enter' || event.code === 'Space') queued.push(ACTION_CONFIRM);
    if (event.code === 'KeyE') queued.push(ACTION_END_DAY);
    if (event.code === 'KeyS') queued.push(ACTION_SELL);
    if (KEY_TO_TOOL[event.code]) queued.push(ACTION_TOOL);
    if (event.code === 'ArrowLeft') cursor.col = Math.max(0, cursor.col - 1);
    if (event.code === 'ArrowRight') cursor.col = Math.min(7, cursor.col + 1);
    if (event.code === 'ArrowUp') cursor.row = Math.max(0, cursor.row - 1);
    if (event.code === 'ArrowDown') cursor.row = Math.min(3, cursor.row + 1);
    event.preventDefault();
  }

  function onKeyUp(event) { held.delete(event.code); }

  function onPointer(event) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 1280;
    const y = (event.clientY - rect.top) / rect.height * 720;
    cursor.col = Math.max(0, Math.min(7, Math.floor((x - 40) / ((1280 - 80 - 14 * 7) / 8))));
    cursor.row = Math.max(0, Math.min(3, Math.floor((y - 40) / ((720 - 80 - 14 * 3) / 4))));
    queued.push(ACTION_CONFIRM);
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('pointerdown', onPointer);

  return {
    cursor,
    take() {
      const actions = queued.reduce((a, b) => a | b, 0);
      queued.length = 0;
      return actions;
    },
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointer);
    },
  };
}
