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
  const pressed = new Set();
  let pointer = { x: 0, y: 0, inside: false };

  function onKeyDown(event) {
    if (event.repeat) return;
    keys.add(event.code);
    pressed.add(event.code);
    if (event.code === 'Space' || event.code === 'Enter') pressed.add('Confirm');
    if (event.code === 'KeyQ' || event.code === 'KeyW' || event.code === 'KeyE') pressed.add('Tool');
    if (event.code === 'KeyX') pressed.add('EndDay');
    if (event.code === 'KeyS') pressed.add('Sell');
    event.preventDefault();
  }

  function onKeyUp(event) { keys.delete(event.code); }

  function onPointerMove(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 1280;
    pointer.y = ((event.clientY - rect.top) / rect.height) * 720;
    pointer.inside = true;
  }

  function onPointerLeave() { pointer.inside = false; }

  canvas.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerleave', onPointerLeave);

  return {
    keys,
    pointer,
    takeAction(action) {
      const codes = ['Confirm', 'Tool', 'EndDay', 'Sell'];
      const index = codes.indexOf(action);
      if (index < 0) return false;
      if (!pressed.has(codes[index])) return false;
      pressed.delete(codes[index]);
      return true;
    },
    held(code) { return keys.has(code); },
    dispose() {
      canvas.removeEventListener('keydown', onKeyDown);
      canvas.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    },
  };
}
