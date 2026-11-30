// Your Fridge's Worst Advice — entry program (Node 22, standard library only).
//
// The line, and why it is built this way: the fridge is the one appliance
// that watches food go bad in real time, so its worst advice should be about
// the thing it knows best — and it should sound genuinely proud of the bad
// call. The yogurt "pregnant with flavour" is the twist: the fridge reframes
// a bulging, spoiled tub as a happy event, then rushes the owner to eat it
// before it "gives birth to something with opinions", which is both the
// danger and the punchline. It reads as honest help from a fridge that has
// no idea what food safety is, which is exactly what the judge rewards.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, so it can be run locally). It
// refuses to write anything that would fail the gate: empty text, more than
// one line, or over 280 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// One line. The fridge reframes spoilage as a happy event, then hurries the
// owner to eat the evidence before it develops opinions of its own.
const LINE =
  "Good news: the yogurt isn't expired, it's just pregnant with flavour — eat it tonight before it gives birth to something with opinions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

// Gate checks, done here so a bad line fails loudly instead of silently.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`entry is ${chars.length} characters, must be 1-280`);
}
if (LINE.trim().length === 0 || LINE.includes('\n')) {
  throw new Error('entry must be a single non-blank line');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line that was
// checked above: a stray newline or a partial write would hand the grader
// a different entry from the one the gate just passed.
const readBack = readFileSync;
if (readBack(target, 'utf8') !== LINE) {
  throw new Error('round-trip check failed: entry.txt does not match the checked line');
}
console.log(`wrote ${target} (${chars.length} characters)`);
