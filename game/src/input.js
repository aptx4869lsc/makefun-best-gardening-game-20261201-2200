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
  const state = { keys: new Set(), actions: 0, x: 0, y: 0 };
  canvas.addEventListener('keydown', (event) => {
    state.keys.add(event.key);
    if (event.key === 'Enter') state.actions |= ACTION_CONFIRM;
    if (event.key === 'q') state.actions |= ACTION_TOOL;
    if (event.key === ' ' || event.key === 'Enter') state.actions |= ACTION_END_DAY;
    if (event.key === 'e') state.actions |= ACTION_SELL;
  });
  canvas.addEventListener('keyup', (event) => state.keys.delete(event.key));
  canvas.addEventListener('mousemove', (event) => {
    state.x = event.offsetX;
    state.y = event.offsetY;
  });
  canvas.addEventListener('mousedown', () => { state.actions |= ACTION_CONFIRM; });
  return state;
}

export function takeActions(state) {
  const actions = state.actions;
  state.actions = 0;
  return actions;
}
