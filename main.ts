// One-Sentence Absurd Invention Pitch.
// Writes exactly one sentence (<= 220 chars) to <MAKEFUN_OUTPUT_DIR>/entry.txt
// and refuses to run if the sentence is not exactly one valid sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 220;

// The pitch: a concrete everyday object (a pen), a specific human annoyance
// (it dies mid-signature), and an unexpected turn in the last words
// (a tiny resignation letter citing burnout).
const SENTENCE =
  "A pen that dies mid-signature, then slides you a tiny resignation letter citing burnout.";

function fail(message) {
  console.error(`invalid pitch: ${message}`);
  process.exit(1);
}

function validate(sentence) {
  const text = sentence.trim();
  if (text.length === 0) fail("sentence is empty");
  if (text.length > MAX_CHARS) {
    fail(`sentence is ${text.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (/[\r\n]/.test(text)) fail("sentence must be a single line");
  if (!/^[A-Z]/.test(text)) fail("sentence must start with a capital letter");
  // Exactly one sentence: exactly one sentence-ending mark, and it is last.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1) {
    fail(`expected exactly one sentence, found ${terminators.length} sentence endings`);
  }
  if (!/[.!?]$/.test(text)) fail("sentence must end with . ! or ?");
  return text;
}

const pitch = validate(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
console.log(`wrote ${pitch.length}-char pitch to ${join(outDir, "entry.txt")}`);
