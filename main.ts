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
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'shots.json'), join(outDir, 'shots.json'));

const dossier = {
  title: 'Hearthfield',
  description:
    'A small offline gardening game: plant, water and harvest a 1280x720 garden through four seasons, ' +
    'with soil moisture that carries between days and a fixed 60 Hz simulation that is deterministic for a given seed.',
  run: 'node --experimental-strip-types main.ts',
  play: 'open game/index.html in a browser, or run node serve.ts and visit http://localhost:8080',
  files: ['game/index.html', 'game/src/config.js', 'game/src/garden.js', 'game/src/input.js',
          'game/src/main.js', 'game/src/random.js', 'game/src/render.js', 'game/src/shots.js',
          'game/src/world.js', 'serve.ts', 'shots.json'],
};
writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier, null, 2));
console.log('Hearthfield entry staged in ' + outDir);
