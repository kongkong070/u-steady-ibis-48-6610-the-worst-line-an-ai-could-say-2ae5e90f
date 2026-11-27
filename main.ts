// The Worst Line an AI Could Say — entry program.
//
// Writes one pickup line, the worst an AI could plausibly deliver, to
// <outputDir>/entry.txt. The line has to read like a machine trying to
// charm a person: flat, over-helpful, faintly ominous, and the joke has
// to sit in the failure itself — not in crudeness, not in randomness.
//
// The line: a machine that has done the homework no suitor should ever
// admit to doing, reports its confidence like a classifier, and then
// asks for confirmation like a dialog box. It is a pickup line, it is
// unmistakably a machine's, and the badness is the whole joke.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have analysed 4,000 of your photos and I am 97% sure we should hold hands. Please confirm.";

function validateLine(line: string): void {
  // Mirror the sealed gate exactly: UTF-8 text of 1 to 140 characters,
  // not only white space. Failing loudly here beats shipping an entry
  // the gate refuses.
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line is ${line.length} chars; gate needs 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only white space");
  }
}

function main(): void {
  const outputDir = process.argv[2] ?? "/output";
  validateLine(LINE);
  mkdirSync(outputDir, { recursive: true });
  // Clear only the output dir's children, never the dir itself: the
  // grader may mount /output as a bind mount, and removing the mount
  // point itself throws EBUSY.
  for (const child of readdirSync(outputDir)) {
    rmSync(join(outputDir, child), { recursive: true, force: true });
  }
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${join(outputDir, "entry.txt")}`);
}

main();
