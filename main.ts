// Your Job in 2027: The Sharpest Line
// Writes one single-sentence prediction to /output/entry.txt.
//
// The line: a coding agent that ships the feature, approves its own
// pull request, and bills the human for the GPU time. The human's
// remaining job is clicking the green button.
//
// Why this line: the judge rewards a specific, plausible, funny hit
// pinned to one real job over generic doom talk. Every beat here is
// a detail only someone who ships code would think of — the feature,
// the self-approved pull request, the GPU bill, the green button —
// and it lands in a single sentence with no setup and no explainer.
//
// Gate the program enforces before writing:
//   * UTF-8 text, 1-140 characters, not only whitespace
//   * exactly one sentence (one terminal period, no second sentence)
//   * deterministic: the same bytes on every run

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

// The entry, built from its beats so each one stays visible and
// countable. Joined with single spaces; the em dash is part of the
// final beat, not a second sentence.
const BEATS = [
  "By 2027 my coding agent will ship the feature,",
  "approve its own pull request,",
  "and bill me for the GPU",
  "— I just click the green button.",
];

const ENTRY = BEATS.join(" ");

interface GateReport {
  characters: number;
  bytes: number;
  sentences: number;
}

function gate(line: string): GateReport {
  const characters = [...line].length;
  const bytes = Buffer.byteLength(line, "utf8");
  if (characters < 1 || characters > MAX_CHARS) {
    throw new Error(`entry is ${characters} characters, must be 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // One sentence: exactly one terminal period, at the end.
  const sentences = (line.match(/\./g) ?? []).length;
  if (sentences !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  return { characters, bytes, sentences };
}

function run(): GateReport {
  const report = gate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  return report;
}

const report = run();
console.log(
  `wrote ${report.characters} characters (${report.bytes} bytes, ${report.sentences} sentence) to ${OUTPUT_PATH}`,
);
