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
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(here, 'shots.json'), join(outDir, 'shots.json'));

const dossier = {
  title: 'Hearthfield',
  entry: 'best-gardening-game-20261201-2200',
  runtime: 'node22',
  game: 'game/index.html',
  screenshots: [
    { name: '1-start.jpg', query: '?shot=start&seed=1' },
    { name: '2-play.jpg', query: '?shot=play&seed=1' },
    { name: '3-end.jpg', query: '?shot=end&seed=1' },
  ],
  controls: {
    move: 'Arrow keys / WASD',
    tool: '1 seed, 2 water, 3 harvest',
    confirm: 'Enter / Space',
    endDay: 'E',
    sell: 'S',
  },
};
writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier, null, 2));
console.log('entry staged in', outDir);
