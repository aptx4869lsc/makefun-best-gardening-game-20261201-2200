// Keyboard and pointer input. Held keys give a bed cursor and a tool; one-shot presses
// (confirm, tool, end day, sell) are queued as bit flags and taken once by the loop.

export const ACTION_CONFIRM = 1;
export const ACTION_TOOL = 2;
export const ACTION_END_DAY = 4;
export const ACTION_SELL = 8;

export const TOOL_SEED = 0;
export const TOOL_WATER = 1;
export const TOOL_HARVEST = 2;

const KEY_TOOL = { '1': TOOL_SEED, '2': TOOL_WATER, '3': TOOL_HARVEST };

export function createInput(target) {
  const state = {
    left: false, right: false, up: false, down: false,
    actions: 0, cursor: [0, 0], pointer: null,
  };
  function onKeyDown(e) {
    switch (e.key) {
      case 'ArrowLeft': case 'a': case 'A': state.left = true; break;
      case 'ArrowRight': case 'd': case 'D': state.right = true; break;
      case 'ArrowUp': case 'w': case 'W': state.up = true; break;
      case 'ArrowDown': case 's': case 'S': state.down = true; break;
      case 'Enter': case ' ': state.actions |= ACTION_CONFIRM; break;
      case 'e': case 'E': state.actions |= ACTION_END_DAY; break;
      case '1': case '2': case '3':
        state.actions |= ACTION_TOOL;
        state.toolKey = KEY_TOOL[e.key];
        break;
      default: return;
    }
    e.preventDefault();
  }
  function onKeyUp(e) {
    switch (e.key) {
      case 'ArrowLeft': case 'a': case 'A': state.left = false; break;
      case 'ArrowRight': case 'd': case 'D': state.right = false; break;
      case 'ArrowUp': case 'w': case 'W': state.up = false; break;
      case 'ArrowDown': case 's': case 'S': state.down = false; break;
      default: return;
    }
    e.preventDefault();
  }
  target.addEventListener('keydown', onKeyDown);
  target.addEventListener('keyup', onKeyUp);
  return state;
}
