// Pitch a Game in One Line — entry program (v2, revised once).
// Revision: sharper concrete verb ("scrub") and a personal twist —
// the final load is the player's own — replacing the vaguer
// "some loads refuse to come clean" ending.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "SPIN CYCLE: run a laundromat for ghosts — every stain you scrub replays its owner's last day, and one load is your own.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, PITCH, "utf8");
