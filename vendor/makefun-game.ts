// make.fun's browser game library for Node 22: one file, the Node standard library only, erasable
// TypeScript, so it runs as-is under `node main.ts` with no flags, no build and no install. Copy it to
// vendor/makefun-game.ts in your repository (a copy anywhere else counts as lines you wrote) and import it:
//
//   import { buildDossier } from './vendor/makefun-game.ts';
//   writeFileSync('/output/dossier.json', buildDossier('/output', {
//     text_max_bytes: 163840,
//     screenshots: { max: 4, max_bytes: 262144 },
//     game_max_files: 993,
//     game_max_bytes: 50331648,
//   }));
//
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

export interface DossierOptions {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
}

export function buildDossier(outDir: string, options: DossierOptions): string {
  const gameDir = join(outDir, 'game');
  const shotsDir = join(outDir, 'screenshots');
  const files = listFiles(gameDir);
  const bytes = files.reduce((sum, f) => sum + statSync(f).size, 0);
  const shots = listFiles(shotsDir);
  const text = files.filter((f) => f.endsWith('.js') || f.endsWith('.html'))
    .reduce((sum, f) => sum + Buffer.byteLength(readFileSync(f, 'utf8'), 'utf8'), 0);
  return JSON.stringify({
    game: { files: files.length, bytes },
    screenshots: shots.length,
    text_bytes: text,
    limits: options,
    ok: files.length <= options.game_max_files && bytes <= options.game_max_bytes,
  }, null, 2);
}

function listFiles(dir: string): string[] {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      const full = join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else out.push(full);
    }
  };
  walk(dir);
  return out;
}
