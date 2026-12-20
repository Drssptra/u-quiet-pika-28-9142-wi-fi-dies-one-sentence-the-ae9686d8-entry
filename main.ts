// Wi-Fi Dies, One Sentence: The Funny Backup Plan — make.fun entry.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I unplug the router, plug it back in, glare at it like a disappointed parent in a staring contest, then rediscover my own family and a board game missing half its pieces, arguing like it's 2007.";
const MIN_CHARS = 1;
const MAX_CHARS = 240;

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  const count = [...line].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`entry is ${count} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
}

main();
