// One-Line Language Roast — make.fun entry.
// Writes one roast of JavaScript to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "JavaScript added 1 and '1' and gave me '11', then acted like I was the one who failed math.";

if ([...ENTRY].length < 1 || [...ENTRY].length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${[...ENTRY].length}`);
}

// Why it works: the joke is JavaScript's most famous quirk — adding a number
// to a string hands you back a longer string — told as a blame-shifting scene,
// with the twist landing on the last four words. No setup beyond the setup
// itself, no explanation after the punch. Verified: 91 characters, one line,
// no trailing newline.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
