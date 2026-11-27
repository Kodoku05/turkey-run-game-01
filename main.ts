import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const ASSET_FOLDERS = ['game', 'screenshots'];
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntryAssets(root: string, output: string) {
  for (const folder of ASSET_FOLDERS) {
    cpSync(join(root, folder), join(output, folder), { recursive: true });
  }
}

const root = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
if (output === root) throw new Error('Output must be separate from the source directory.');
mkdirSync(output, { recursive: true });
copyEntryAssets(root, output);
const dossier = buildDossier(output, DOSSIER_LIMITS);
writeFileSync(join(output, 'dossier.json'), dossier);
console.log(`Wrote ${dossier.byteLength} bytes to ${join(output, 'dossier.json')}`);
