// One Line, Real Pain: Deploying on a Friday — tier-check improvement.
// Writes exactly one line to entry.txt in the output directory the
// grader provides, with no trailing newline. Node 22, no dependencies,
// fully deterministic: the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, chosen by the funnel recorded in FUNNEL.md: a secret
// self-approved Friday deploy kills checkout, and Priya lists the
// author's three roles — writer, approver, deployer — as separate
// postmortem witnesses. 139 of the gate's 140 characters.
const ENTRY =
  "Friday 4:58 I wrote, approved and quietly deployed my PR; checkout died, and Priya listed all three of us as separate postmortem witnesses.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function assertGateShape(line: string): void {
  // The sealed gate accepts UTF-8 text of 1 to 140 characters, not only
  // white space. Fail loudly here rather than write an invalid entry.
  const chars = [...line].length;
  if (chars < 1 || chars > 140 || line.trim().length === 0) {
    throw new Error(`entry line out of gate range: ${chars} characters`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading/trailing whitespace");
  }
  // Plain ASCII, so character count and byte count must agree.
  if (Buffer.byteLength(line, "utf8") !== chars) {
    throw new Error("entry line must be single-byte UTF-8");
  }
}

function main(): void {
  assertGateShape(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the file is the line, byte for byte.
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

main();
