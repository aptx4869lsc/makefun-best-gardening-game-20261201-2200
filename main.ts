// Entry point for the best-gardening-game entry (Node 22, standard library only).
// The game itself is the game/ folder: plain static files a desktop browser loads
// offline (game/index.html plus its ES modules, no library and no network request).
// This program hands the entry in: it copies game/ and shots.json from beside this
// file to the output directory and writes dossier.json, the summary the judge reads.
//
// Inside the grader's container the output directory is /output. Outside it,
// MAKEFUN_OUTPUT_DIR stands in for /output so the same code can be exercised locally.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKFUN_OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'shots.json'), join(outDir, 'shots.json'));

const dossier = {
  title: 'Hearthfield',
  kind: 'browser-game',
  run: 'open game/index.html in a desktop browser, or: node serve.ts',
  files: ['game/index.html', 'game/src/config.js', 'game/src/garden.js', 'game/src/input.js', 'game/src/main.js', 'game/src/random.js', 'game/src/render.js', 'game/src/shots.js'],
  deterministic: 'the simulation steps at a fixed 1/60s and every random draw comes from a seeded mulberry32, so the same seed replays the same garden',
  offline: 'no network request, no third-party dependency, no build step',
};
writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier, null, 2));
