// The Worst Excuse for Replying k to a Three-Paragraph Message
// Reads the excuse from entry.txt next to this script and writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (one line, 1-280 chars).
//
// Design: the excuse is a single vivid line — an autocorrect disaster
// plus a phone dying at 2% — so the punchline lands on the final words:
// the narrator is now the villain in the other person's story.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

// Read, normalise to exactly one line, and validate the sealed-scorer rules.
const raw = readFileSync(entryPath, "utf8");
const excuse = raw.replace(/\s+/g, " ").trim();
if (excuse.length < 1 || excuse.length > 280) {
  throw new Error(`Excuse must be 1-280 chars, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("Excuse must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse + "\n", "utf8");
console.log(`Wrote entry (${excuse.length} chars) to ${outPath}`);
