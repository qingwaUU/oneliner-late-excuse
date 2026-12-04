// Funniest Late Excuse: One Sentence, Judged
// u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// Writes exactly one sentence — the chosen late excuse — to
// /output/entry.txt. No network, no clock, no randomness: the output is
// a fixed string, so every run produces byte-identical text.
// The line is 148 characters, inside the competition's 1–199 cap.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — the office's new standing desk stood up, walked out, and I spent forty minutes in the stairwell convincing it to come back to work.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
} catch {
  // Local fallback when /output is not writable: same text, same bytes.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE, "utf8");
}
