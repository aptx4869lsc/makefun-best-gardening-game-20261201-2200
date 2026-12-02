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
  const keys = new Set();
  const queue = [];
  const state = { cursor: 0, tool: TOOL_SEED, actions: 0 };

  function onKeyDown(event) {
    if (event.repeat) return;
    keys.add(event.code);
    if (event.code === 'Enter') queue.push(ACTION_CONFIRM);
    if (event.code === 'KeyQ') queue.push(ACTION_TOOL);
    if (event.code === 'KeyE') queue.push(ACTION_END_DAY);
    if (event.code === 'KeyS') queue.push(ACTION_SELL);
  }
  function onKeyUp(event) {
    keys.delete(event.code);
  }
  function onPointer(event) {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 1280;
    const y = ((event.clientY - rect.top) / rect.height) * 720;
    const col = Math.floor((x - 160) / 96);
    const row = Math.floor((y - 120) / 96);
    if (col >= 0 && row >= 0 && col < 8 && row < 5) state.cursor = col + row * 8;
    queue.push(ACTION_CONFIRM);
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('pointerdown', onPointer);

  return {
    state,
    take() {
      let actions = 0;
      while (queue.length) actions |= queue.shift();
      return actions;
    },
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointer);
    },
  };
}
