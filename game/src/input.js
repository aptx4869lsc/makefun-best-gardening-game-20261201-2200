// Keyboard and pointer input. Held keys give a bed cursor and a tool; one-shot presses
// (confirm, tool, end day, sell) are queued as bit flags and taken once by the loop.

export const ACTION_CONFIRM = 1;
export const ACTION_TOOL = 2;
export const ACTION_END_DAY = 4;
export const ACTION_SELL = 8;

export const TOOL_SEED = 0;
export const TOOL_WATER = 1;
export const TOOL_HARVEST = 2;

export function createInput(canvas, field) {
  const state = {
    action: 0,
    cursor: 0,
    tool: TOOL_SEED,
    pointerX: 0,
    pointerY: 0,
  };

  function bedAt(x, y) {
    const beds = field.beds;
    for (let i = 0; i < beds.length; i += 1) {
      const bed = beds[i];
      if (x >= bed.x && x <= bed.x + bed.w && y >= bed.y && y <= bed.y + bed.h) return i;
    }
    return -1;
  }

  canvas.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * field.width;
    const y = ((event.clientY - rect.top) / rect.height) * field.height;
    state.pointerX = x;
    state.pointerY = y;
    const index = bedAt(x, y);
    if (index >= 0) state.cursor = index;
  });

  canvas.addEventListener('pointerdown', (event) => {
    state.action |= ACTION_CONFIRM;
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * field.width;
    const y = ((event.clientY - rect.top) / rect.height) * field.height;
    const index = bedAt(x, y);
    if (index >= 0) state.cursor = index;
  });

  window.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowRight': state.cursor = (state.cursor + 1) % field.beds.length; break;
      case 'ArrowLeft': state.cursor = (state.cursor + field.beds.length - 1) % field.beds.length; break;
      case '1': state.tool = TOOL_SEED; break;
      case '2': state.tool = TOOL_WATER; break;
      case '3': state.tool = TOOL_HARVEST; break;
      case 'Enter': state.action |= ACTION_CONFIRM; break;
      case 'e': case 'E': state.action |= ACTION_END_DAY; break;
      case 's': case 'S': state.action |= ACTION_SELL; break;
      default: break;
    }
  });

  return state;
}

export function takeAction(state) {
  const action = state.action;
  state.action = 0;
  return action;
}
