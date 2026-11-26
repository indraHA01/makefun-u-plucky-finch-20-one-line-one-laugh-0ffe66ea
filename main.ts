// One Line, One Laugh — make.fun entry (u-plucky-finch-20-one-line-one-laugh-0ffe66ea)
//
// The whole entry is a single funny line, at most 200 characters.
// This program writes exactly that line to /output/entry.txt — nothing
// else. The gate checks the file is UTF-8 text of 1 to 200 characters,
// not only whitespace; the judge then reads the line on its own.
//
// The line: a man hires a life coach, and the coach gives up on him so
// completely that the client becomes the coach's warning to others.
// The turn is the punchline — the helper quits, and the failure gets
// monetised as a cautionary tale. No setup beyond the premise, no stock
// pun, just a reversal that lands in one beat and repeats well.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry. 67 characters — well inside the 200-character cap.
// Tightened: the semicolon makes the reversal land in one beat, and
// "in his talks" was dead weight — a cautionary tale needs no venue.
const ENTRY =
  "I hired a life coach; he quit and now uses me as a cautionary tale.";

// Where the entry goes. The grader runs this in a sandbox with /output
// mounted; OUTPUT_PATH exists only so the entry can be tested locally.
const OUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  const line = ENTRY.trim();

  // Enforce the gate ourselves before writing anything.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`Entry must be 1-200 characters, got ${line.length}`);
  }
  if (!/\S/.test(line)) {
    throw new Error("Entry must not be only whitespace");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  // No trailing newline: the file is exactly the line, byte for byte.
  writeFileSync(OUT_PATH, line, "utf8");
  console.log(`Wrote ${line.length} characters to ${OUT_PATH}`);
}

main();
