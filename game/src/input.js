// Keyboard and pointer input. Held keys give a bed cursor and a tool; one-shot presses
// (confirm, tool, end day, sell) are queued as bit flags and taken once by the loop.

export const ACTION_CONFIRM = 1;
export const ACTION_TOOL = 2;
export const ACTION_END_DAY = 4;
export const ACTION_SELL = 8;

export const TOOL_SEED = 0;
export const TOOL_WATER = 1;
export const TOOL_HARVEST = 2;

export const KEY_TOOL = ['Digit1', 'Digit2', 'Digit3'];

export function createInput(canvas) {
  const state = {
    action: 0,
    dx: 0,
    dy: 0,
    col: 0,
    row: 0,
    tool: TOOL_SEED,
  };
  const rect = () => canvas.getBoundingClientRect();

  function toBed(clientX, clientY) {
    const r = rect();
    const x = (clientX - r.left) / r.width * 1280;
    const y = (clientY - r.top) / r.height * 720;
    const col = Math.floor((x - 96) / 168);
    const row = Math.floor((y - 150) / 168);
    state.col = Math.max(0, Math.min(5, col));
    state.row = Math.max(0, Math.min(2, row));
  }

  canvas.addEventListener('pointermove', (e) => toBed(e.clientX, e.clientY));
  canvas.addEventListener('pointerdown', (e) => { toBed(e.clientX, e.clientY); state.action |= ACTION_CONFIRM; });
  window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowLeft') state.dx = -1;
    if (e.code === 'ArrowRight') state.dx = 1;
    if (e.code === 'ArrowUp') state.dy = -1;
    if (e.code === 'ArrowDown') state.dy = 1;
    if (e.code === 'Enter' || e.code === 'Space') state.action |= ACTION_CONFIRM;
    if (e.code === 'KeyQ') state.action |= ACTION_TOOL;
    if (e.code === 'KeyE') state.action |= ACTION_END_DAY;
    if (e.code === 'KeyS') state.action |= ACTION_SELL;
    const toolIndex = KEY_TOOL.indexOf(e.code);
    if (toolIndex >= 0) state.tool = toolIndex;
  });
  return state;
}

export function takeAction(state) {
  const action = state.action;
  state.action = 0;
  return action;
}
