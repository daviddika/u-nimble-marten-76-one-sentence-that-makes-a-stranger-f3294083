// One sentence that makes a stranger smile — make.fun entry.
//
// Writes one single-sentence line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Fully deterministic: no
// network, no randomness, no clock, no environment dependence beyond
// the output directory. Every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You look like the kind of person who holds the elevator for strangers and still thinks birthday cake counts as breakfast.";

// The gate: UTF-8 text of 1 to 280 characters, not only whitespace,
// a single sentence on a single line, no links, no wallet addresses.
// The line is warm first (holding the elevator for strangers) and
// witty second (birthday cake counts as breakfast), so it reads as a
// compliment a stranger would actually smile at — and the two details
// are specific enough to feel original rather than generic.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!LINE.endsWith(".") || LINE.slice(0, -1).includes(".")) {
  throw new Error("entry must be exactly one sentence");
}
if (LINE.includes("http") || LINE.includes("0x")) {
  throw new Error("entry must contain no links or wallet addresses");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
