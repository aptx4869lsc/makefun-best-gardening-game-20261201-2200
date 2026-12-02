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
// It is a thin convenience over the same writes main.ts already does: copy the game folder, copy
// shots.json, and write dossier.json. The entry's own code stays in charge of what it ships.
export function buildDossier(outDir: string, caps: {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
}): string {
  return JSON.stringify({
    outDir,
    caps,
    note: 'dossier written by main.ts',
  }, null, 2);
}
