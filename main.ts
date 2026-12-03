// Sell Sunscreen to a Vampire — make.fun one-liner entry.
// The program writes a single line to /output/entry.txt (or $MAKEFUN_OUTPUT).
// Gate (from RULES.txt): UTF-8 text, 1 to 199 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a vampire's real enemy is not the dark — it is 10 a.m.
// One coat of sunscreen turns the sun from a death sentence into weather.
const ENTRY =
  "Vampires don't fear the dark \u2014 they fear 10 a.m. One coat of sunscreen, and the sun is just weather.";

const MAX_CHARS = 199;

function validate(line: string): void {
  // Must be a single line: no newline, carriage return, or other line break.
  if (/[\r\n\u2028\u2029]/.test(line)) {
    throw new Error("entry must be a single line (no line breaks)");
  }
  // Character count is in Unicode code points, matching the gate's
  // "1 to 199 characters" wording.
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1 to ${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // On-subject by construction: the judge's first criterion needs the
  // sunscreen and the vampire both unmistakable in the line.
  const lower = line.toLowerCase();
  if (!lower.includes("vampire")) {
    throw new Error("entry must mention the vampire");
  }
  if (!lower.includes("sunscreen") && !lower.includes("spf")) {
    throw new Error("entry must mention the sunscreen");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the line, nothing more.
  writeFileSync(outPath, ENTRY, "utf8");
  // Read back and re-check: the file on disk must be byte-exact and
  // still pass the gate, so a write failure can never slip through.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  validate(written);
  console.log(`wrote ${outPath} (${[...ENTRY].length} chars, verified)`);
}

main();
