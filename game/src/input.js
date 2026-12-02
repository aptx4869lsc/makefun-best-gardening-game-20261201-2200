// Keyboard and pointer input. Held keys give a bed cursor and a tool; one-shot presses
// (confirm, tool, end day, sell) are queued as bit flags and taken once by the loop.

export const ACTION_CONFIRM = 1;
export const ACTION_TOOL = 2;
export const ACTION_END_DAY = 4;
export const ACTION_SELL = 8;

export const TOOL_SEED = 0;
export const TOOL_WATER = 1;
export const TOOL_HARVEST = 2;

export const KEY_TOOL = {
  Digit1: TOOL_SEED,
  Digit2: TOOL_WATER,
  Digit3: TOOL_HARVEST,
};

export function createInput(canvas) {
  const state = {
    actions: 0,
    cursor: { col: 0, row: 0 },
    tool: TOOL_SEED,
    crop: 'radish',
  };

  function onKeyDown(event) {
    if (event.code in KEY_TOOL) {
      state.tool = KEY_TOOL[event.code];
      state.actions |= ACTION_TOOL;
    } else if (event.code === 'KeyQ') {
      state.crop = nextCrop(state.crop);
      state.actions |= ACTION_TOOL;
    } else if (event.code === 'Enter' || event.code === 'Space') {
      state.actions |= ACTION_CONFIRM;
    } else if (event.code === 'KeyE') {
      state.actions |= ACTION_END_DAY;
    } else if (event.code === 'KeyS') {
      state.actions |= ACTION_SELL;
    } else if (event.code === 'ArrowLeft') {
      state.cursor.col = Math.max(0, state.cursor.col - 1);
    } else if (event.code === 'ArrowRight') {
      state.cursor.col = Math.min(5, state.cursor.col + 1);
    } else if (event.code === 'ArrowUp') {
      state.cursor.row = Math.max(0, state.cursor.row - 1);
    } else if (event.code === 'ArrowDown') {
      state.cursor.row = Math.min(2, state.cursor.row + 1);
    }
  }

  canvas.addEventListener('keydown', onKeyDown);
  return state;
}

const CROP_ORDER = ['radish', 'lettuce', 'carrot', 'pumpkin'];

function nextCrop(current) {
  const index = CROP_ORDER.indexOf(current);
  return CROP_ORDER[(index + 1) % CROP_ORDER.length];
}

/** Take the queued one-shot actions and clear them. */
export function takeActions(state) {
  const actions = state.actions;
  state.actions = 0;
  return actions;
}
