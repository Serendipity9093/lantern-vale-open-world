// Lantern Vale — Courier of the River Lanterns (Node 22, standard library only).
// The game is this directory's game/ folder: one self-contained static page
// (game/index.html, procedural canvas art, no library, no network request).
// This program hands it in: it copies game/ and screenshots/ from beside this
// file to MAKEFUN_OUTPUT_DIR (or /output in the grader) and writes
// dossier.json there with the vendored make.fun library.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: open game/index.html in a desktop browser (works offline).

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Guards before copying: the entry page must exist beside this file, and
// screenshots/ must hold 3–4 JPEG renders within the 256 KiB cap, so a bad
// hand-in fails here with a clear message instead of at the scorer.
const indexHtml = join(here, 'game', 'index.html');
if (!existsSync(indexHtml)) {
  console.error('main.ts: game/index.html is missing beside main.ts; nothing handed in.');
  process.exit(1);
}
const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort()
  : [];
if (shots.length < 3 || shots.length > 4) {
  console.error(`main.ts: screenshots/ holds ${shots.length} file(s); 3 or 4 JPEG screenshots are required.`);
  process.exit(1);
}
for (const name of shots) {
  const bytes = statSync(join(shotsDir, name)).size;
  if (!/\.jpe?g$/i.test(name)) {
    console.error(`main.ts: screenshots/${name} is not a JPEG screenshot.`);
    process.exit(1);
  }
  if (bytes > 262144) {
    console.error(`main.ts: screenshots/${name} is ${bytes} bytes, over the 262144-byte cap.`);
    process.exit(1);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the dossier bytes; the
// others refuse an entry the scorer would refuse (more than 4 screenshots or
// one over 256 KiB; more than 993 entries in game/ or 48 MiB of game files,
// or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`main.ts: wrote ${join(out, 'dossier.json')} (game/ + screenshots/ copied to ${out})`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
