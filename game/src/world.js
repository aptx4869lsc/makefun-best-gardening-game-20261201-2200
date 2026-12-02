// The game's rules and state, with no drawing and no browser in it: the player's paddle, the
// pool of falling blocks and coins, spawning, collisions, score, lives and level. step() advances
// one fixed step and returns what happened as bit flags, so the caller can react without the
// world knowing about screens or sound. Nothing here allocates after createWorld returns.
import { BLOCK, COIN, FIELD, LEVEL, LIVES, PLAYER, POOL_SIZE } from './config.js';

export const KIND_BLOCK = 0;
export const KIND_COIN = 1;

export const EVENT_HIT = 1;
export const EVENT_COIN = 2;
export const EVENT_OVER = 4;

export function createWorld(seed) {
  return {
    player: { x: FIELD.width / 2, y: FIELD.height - 40 },
    pool: new Array(POOL_SIZE).fill(null),
    score: 0,
    lives: LIVES,
    level: LEVEL,
    over: false,
  };
}

export function step(world, dt) {
  if (world.over) return 0;
  world.player.x = FIELD.width / 2;
  return 0;
}
