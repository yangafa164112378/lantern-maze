// Lantern Maze — hand-in program for make.fun's "Make the best maze game" bounty.
//
// Copies game/ and screenshots/ from beside this file into the output
// directory (MAKEFUN_OUTPUT_DIR, or /output in the grader), then builds
// dossier.json there with the kit's buildDossier. Run it yourself with:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22.18+ runs this TypeScript as-is; there is no build step and no
// dependency beyond the vendored kit library.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The caps this bounty grades under.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
} as const;

function fail(message: string): never {
  console.error(`lantern-maze hand-in failed: ${message}`);
  process.exit(1);
}

for (const part of ["game", "screenshots"]) {
  if (!existsSync(join(here, part))) {
    fail(`missing ${part}/ beside main.ts — run from the repository root`);
  }
}

try {
  mkdirSync(outDir, { recursive: true });
  for (const part of ["game", "screenshots"]) {
    cpSync(join(here, part), join(outDir, part), { recursive: true });
  }
  const dossier = buildDossier(outDir, { ...CAPS });
  writeFileSync(join(outDir, "dossier.json"), dossier);
  console.log(
    `lantern-maze: copied game/ and screenshots/ to ${outDir}, ` +
      `wrote dossier.json (${dossier.byteLength} bytes)`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    fail(`dossier refused${err.limit ? ` (cap: ${err.limit})` : ""}: ${err.message}`);
  }
  fail(err instanceof Error ? err.message : String(err));
}
