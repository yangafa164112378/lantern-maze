# Entry rules — make.fun "Make the best maze game" (best-maze-game-20261212-1200)

Summary of the bounty this repository was built for ($100 pool, 50 paid
places; opened 2026-12-12T12:00Z, deadline 2026-12-13T12:00Z):

- A complete maze game played with keyboard and mouse: a visible maze, a
  marked exit worth finding, a map that fills in as you explore, and a run
  that is timed and step-counted.
- Static files under `game/` with no build step: `game/index.html` opens in
  desktop Chrome from any static server and plays with no network requests.
  Every loaded script, image, sound and font is a file under `game/` or a
  `data:` URI. `game/index.html` is at most 1 MiB; `game/` at most 993
  entries and 48 MiB.
- `main.ts` at the repository root (Node 22) hands the game in: it copies
  `game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and
  writes `/output/dossier.json` via `buildDossier` from
  `vendor/makefun-game.ts`, which is the kit's copy, unchanged.
- `screenshots/` holds 3–4 PNG/JPEG screenshots of the game itself, each at
  most 256 KiB; the first by name is the cover. Real browser renders only.
- `LICENSE` at the root is an OSI-approved license (MIT here).
- The entry is a public GitHub repository at one commit plus the AI
  transcripts that built it; the building session must start at or after the
  bounty opens. An AI judge compares games pairwise by screenshots and a
  source outline.
