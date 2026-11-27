// One Line to Your Younger Self — u-boothlord-one-line-to-your-younger-self-22e97f76
// Writes a single line to /output/entry.txt. Node 22, zero dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The one line, held as a named constant so it is easy to read and review.
const LINE_TO_YOUNGER_SELF =
  "Kid, the applause you're starving for will never feed you — learn to cook, and eat warm, and stay.";

// The gate: a single line, 1-200 characters, not only white space.
function validateLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
}

function main(): void {
  validateLine(LINE_TO_YOUNGER_SELF);

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE_TO_YOUNGER_SELF, "utf8");
}

main();
