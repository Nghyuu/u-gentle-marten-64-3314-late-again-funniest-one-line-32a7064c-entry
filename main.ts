// late-again entry 2 — parrot alarm line writer.
//
// Behaviour: read the entry line from line.txt next to this file and
// write it verbatim (no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node standard library only; paths are anchored at this file's location
// via import.meta.url, so the working directory does not matter.

import { readFileSync, writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// The output directory must be supplied by the harness.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = readFileSync(join(here, "line.txt"), "utf8");

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line);

try {
  chmodSync(target, 0o644);
} catch {
  // Permissions on the output file are best-effort; the content is already written.
}
