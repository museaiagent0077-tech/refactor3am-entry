// The 3 A.M. Refactor Commit Message, in One Line
// Builds the commit message from parts, validates it, and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or output/entry.txt as a fallback).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WHAT = "the billing logic";
const WHEN = "at 3 a.m.";
const TWIST_A = "refunds now round themselves up";
const TWIST_B = "the tests forgave me";
const TWIST_C = "the router learned a shortcut nobody approved";

function buildLine(): string {
  const parts = [
    `Refactored ${WHAT} ${WHEN} so ${TWIST_A},`,
    `${TWIST_B}, and ${TWIST_C}.`,
  ];
  return parts.join(" ");
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!line.endsWith(".")) {
    throw new Error("line must be a single sentence ending with a period");
  }
  // Exactly one sentence: a single terminating period, no other sentence ends.
  // Ignore the abbreviation in "3 a.m." when counting.
  const stripped = line.replace(/a\.m\./g, "am");
  const periods = (stripped.match(/\./g) ?? []).length;
  if (periods !== 1) {
    throw new Error(`line must be exactly one sentence, found ${periods} periods`);
  }
  // Roughly one breath of a commit message: 15-35 words.
  const words = line.trim().split(/\s+/).length;
  if (words < 15 || words > 35) {
    throw new Error(`line should be 15-35 words, got ${words}`);
  }
}

function main(): void {
  const line = buildLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(line);
}

main();
