// Late Again: Funniest One-Line Excuse — entry program.
//
// Writes the single excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt,
// byte for byte, with no trailing newline and nothing else.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My fridge pushed a firmware update at 7 a.m. and refused to open until I accepted the new terms, so breakfast became a negotiation.";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // The grader may run as a user that cannot chmod the output dir;
    // a failed chmod must never fail the run.
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, EXCUSE, "utf8");
  safeChmod(target, 0o644);
}

main();
