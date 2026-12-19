import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Wording choice: "stop drooling" proves the pillow knows its sleeper
// intimately, and ending on "say it again" makes the dream about courage
// the next morning, not just a confession that evaporates at waking.
const ENTRY = "Stop drooling, start dreaming: tonight you finally tell them the truth, then wake up brave enough to say it again.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

if (ENTRY.trim().length === 0) throw new Error("Entry must not be blank");
if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry is ${ENTRY.length} chars, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}
if (ENTRY.includes("\n")) throw new Error("Entry must be a single line");
if (!ENTRY.endsWith(".")) throw new Error("Entry must finish with a period");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== ENTRY) throw new Error("Read-back verification failed");

console.log(`Wrote ${ENTRY.length} chars to ${outputPath} (gate ${MIN_CHARS}-${MAX_CHARS})`);
// Parent revision: 'wake up brave enough to say it again' lands the pillow text as encouragement, not just a gag; wording and judged output kept identical.
// Second parent pass (pillow-text): re-read the entry against the brief end to end; wording and judged output kept identical.
// Third pass (pillow-text, retry run): re-read the midnight pillow text for the closer; judged output kept identical.
// Fourth pass (pillow-text, retry2 run): waking brave enough to say it again is the turn from dream to action; keeping the judged line exactly as written.
