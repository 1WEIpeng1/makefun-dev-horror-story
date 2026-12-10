// The One-Sentence Dev Horror Story
// Writes a single-sentence developer horror story to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 5:59 p.m. on Friday I deployed the wrong branch to production, the database had no backup, and the rollback plan was a sticky note that said 'good luck'.";

// Gate guard: one sentence, 1-200 chars, not only whitespace.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside gate 1-200`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (/\.\s+[A-Z]/.test(line) || /[!?]/.test(line) || !line.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
