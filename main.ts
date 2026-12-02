// Late Again — one-line excuse writer.
//
// The whole job is to drop the excuse line into the grader's output
// directory as entry.txt, byte for byte, with no trailing newline.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Where this script lives, resolved from its own URL (never cwd).
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The excuse itself: exactly 131 characters, written verbatim with no
// trailing newline — the grader compares bytes, not lines.
const EXCUSE =
  "My fridge pushed a firmware update at 7 a.m. and refused to open until I accepted the new terms, so breakfast became a negotiation.";

// Best-effort permission fix: the grader's /output is root-owned, so a
// chmod can legitimately fail there. Never let that sink the run.
function tryChmod(target: string, mode: number): void {
  try {
    chmodSync(target, mode);
  } catch {
    // Swallow: the file content is what matters, not its mode bits.
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to guess a fallback");
  }
  mkdirSync(outDir, { recursive: true });
  const dest = join(outDir, "entry.txt");
  writeFileSync(dest, EXCUSE, "utf8");
  tryChmod(dest, 0o644);
  void scriptDir;
}

main();
